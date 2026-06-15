import React, { useEffect, useState } from "react";
import { apiFetch, isAuthExpired } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Trash2, Pencil, Loader2, AlertCircle, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface Mentor {
  mentorId: number;
  fullName: string;
  email?: string;
  phoneNumber?: string;
  meetingLink?: string;
  classLink?: string;
  projectsLink?: string;
  createdById?: string;
  createdBy?: string | null;
  modifiedById?: string;
  modifiedBy?: string | null;
}

export const MentorManagement: React.FC = () => {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [editingMentor, setEditingMentor] = useState<Mentor | null>(null);
  const [formError, setFormError] = useState<string>("");
  const [formSuccess, setFormSuccess] = useState<string>("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    meetingLink: "",
    classLink: "",
    projectsLink: "",
  });

  useEffect(() => {
    loadMentors();
  }, []);

  const loadMentors = async () => {
    try {
      setLoading(true);
      const response = await apiFetch("/api/mentors?pageNumber=1&pageSize=100");

      if (isAuthExpired(response)) {
        toast.error("Session expired. Please log in again.");
        return;
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(JSON.stringify(errorData));
      }

      const data = await response.json();
      setMentors(data.items || []);
    } catch (error) {
      console.error("Error loading mentors:", error);
      toast.error("Could not load mentors. Please refresh the page.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (mentor?: Mentor) => {
    setFormError("");
    setFormSuccess("");
    if (mentor) {
      setEditingMentor(mentor);
      setFormData({
        fullName: mentor.fullName,
        email: mentor.email || "",
        phoneNumber: mentor.phoneNumber || "",
        meetingLink: mentor.meetingLink || "",
        classLink: mentor.classLink || "",
        projectsLink: mentor.projectsLink || "",
      });
    } else {
      setEditingMentor(null);
      setFormData({
        fullName: "",
        email: "",
        phoneNumber: "",
        meetingLink: "",
        classLink: "",
        projectsLink: "",
      });
    }
    setIsOpen(true);
  };

  const handleCloseDialog = () => {
    setIsOpen(false);
    setEditingMentor(null);
    setFormError("");
    setFormSuccess("");
    setFormData({
      fullName: "",
      email: "",
      phoneNumber: "",
      meetingLink: "",
      classLink: "",
      projectsLink: "",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    // Validation
    if (!formData.fullName.trim()) {
      setFormError("Full Name is required");
      return;
    }

    if (!formData.email.trim()) {
      setFormError("Email is required");
      return;
    }

    if (!formData.email.includes("@")) {
      setFormError("Please enter a valid email address");
      return;
    }

    if (!formData.phoneNumber.trim()) {
      setFormError("Phone Number is required");
      return;
    }

    try {
      const isEditing = !!editingMentor;
      const method = isEditing ? "PUT" : "POST";
      const url = isEditing ? `/api/mentors/${editingMentor.mentorId}` : "/api/mentors";

      const requestBody: Record<string, string> = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phoneNumber: formData.phoneNumber.trim(),
      };

      if (formData.meetingLink?.trim()) {
        requestBody.meetingLink = formData.meetingLink.trim();
      }
      if (formData.classLink?.trim()) {
        requestBody.classLink = formData.classLink.trim();
      }
      if (formData.projectsLink?.trim()) {
        requestBody.projectsLink = formData.projectsLink.trim();
      }

      console.log(`[Mentor ${isEditing ? "Update" : "Create"}]`, requestBody);

      const response = await apiFetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (isAuthExpired(response)) {
        setFormError("Session expired. Please log in again.");
        return;
      }

      if (!response.ok) {
        try {
          const errorData = await response.json();
          const errorMsg = errorData.message || errorData.error || errorData.title || errorData.detail || JSON.stringify(errorData);
          setFormError(errorMsg);
          console.error("API Error:", errorData);
        } catch {
          setFormError(`Error ${response.status}: ${response.statusText}`);
        }
        return;
      }

      const savedMentor = await response.json();

      if (isEditing) {
        setMentors(mentors.map((m) => (m.mentorId === savedMentor.mentorId ? savedMentor : m)));
        setFormSuccess(`✓ ${savedMentor.fullName} updated successfully`);
      } else {
        setMentors([...mentors, savedMentor]);
        setFormSuccess(`✓ ${savedMentor.fullName} added successfully`);
      }

      // Close dialog after success
      setTimeout(() => handleCloseDialog(), 1500);
    } catch (error) {
      console.error("Error saving mentor:", error);
      setFormError(error instanceof Error ? error.message : "An unexpected error occurred");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this mentor?")) {
      return;
    }

    try {
      const response = await apiFetch(`/api/mentors/${id}`, {
        method: "DELETE",
      });

      if (isAuthExpired(response)) {
        toast.error("Session expired. Please log in again.");
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to delete mentor");
      }

      setMentors(mentors.filter((m) => m.mentorId !== id));
      toast.success("Mentor deleted successfully");
    } catch (error) {
      console.error("Error deleting mentor:", error);
      toast.error("Failed to delete mentor");
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Mentor Management</CardTitle>
              <CardDescription>Create and manage mentors in the system</CardDescription>
            </div>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => handleOpenDialog()}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Mentor
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingMentor ? "Edit Mentor" : "Add New Mentor"}</DialogTitle>
                </DialogHeader>

                {formError && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{formError}</AlertDescription>
                  </Alert>
                )}

                {formSuccess && (
                  <Alert className="bg-green-50 border-green-200">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">{formSuccess}</AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="e.g., John Mentor"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="e.g., john@skillgo.com"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number *</Label>
                    <Input
                      id="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={(e) =>
                        setFormData({ ...formData, phoneNumber: e.target.value })
                      }
                      placeholder="e.g., 0700000000"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="meetingLink">Meeting Link</Label>
                    <Input
                      id="meetingLink"
                      value={formData.meetingLink}
                      onChange={(e) =>
                        setFormData({ ...formData, meetingLink: e.target.value })
                      }
                      placeholder="e.g., https://meet.google.com/..."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="classLink">Class Link</Label>
                    <Input
                      id="classLink"
                      value={formData.classLink}
                      onChange={(e) =>
                        setFormData({ ...formData, classLink: e.target.value })
                      }
                      placeholder="e.g., Meet link"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="projectsLink">Projects Link</Label>
                    <Input
                      id="projectsLink"
                      value={formData.projectsLink}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          projectsLink: e.target.value,
                        })
                      }
                      placeholder="e.g., Projects details"
                    />
                  </div>

                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCloseDialog}
                    >
                      Cancel
                    </Button>
                    <Button type="submit">
                      {editingMentor ? "Update" : "Create"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
          ) : mentors.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No mentors created yet. Click "Create Mentor" to add one.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Meeting Link</TableHead>
                    <TableHead>Class Link</TableHead>
                    <TableHead>Projects Link</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mentors.map((mentor) => (
                    <TableRow key={mentor.mentorId}>
                      <TableCell className="font-medium">
                        {mentor.fullName}
                      </TableCell>
                      <TableCell>{mentor.email || "-"}</TableCell>
                      <TableCell>{mentor.phoneNumber || "-"}</TableCell>
                      <TableCell className="text-sm truncate max-w-xs">
                        {mentor.meetingLink || "-"}
                      </TableCell>
                      <TableCell className="text-sm truncate max-w-xs">
                        {mentor.classLink || "-"}
                      </TableCell>
                      <TableCell className="text-sm truncate max-w-xs">
                        {mentor.projectsLink || "-"}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleOpenDialog(mentor)}
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(mentor.mentorId)}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

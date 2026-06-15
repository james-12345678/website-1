import React, { useEffect, useState } from "react";
import { apiFetch, isAuthExpired } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, AlertCircle, CheckCircle, Info } from "lucide-react";
import { toast } from "sonner";

interface Mentor {
  mentorId: number;
  fullName: string;
}

interface Student {
  userId: string;
  fullName: string;
}

interface Assignment {
  id?: string;
  mentorId: number;
  userId: string;
  mentorName?: string;
  studentName?: string;
}

export const AssignMentorManagement: React.FC = () => {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState<string>("");
  const [selectedStudent, setSelectedStudent] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      // Load mentors dropdown
      const mentorsRes = await apiFetch("/api/mentors/dropdown");
      if (isAuthExpired(mentorsRes)) {
        setErrorMessage("Session expired. Please log in again.");
        return;
      }
      let mentorsData: Mentor[] = [];
      if (!mentorsRes.ok) {
        console.warn("Failed to load mentors:", mentorsRes.status);
      } else {
        mentorsData = await mentorsRes.json();
        setMentors(mentorsData);
      }

      // Load paid trainees
      const studentsRes = await apiFetch("/api/mentors/paid-trainees");
      if (isAuthExpired(studentsRes)) {
        setErrorMessage("Session expired. Please log in again.");
        return;
      }
      let studentsData: Student[] = [];
      if (!studentsRes.ok) {
        console.warn("Failed to load students:", studentsRes.status);
      } else {
        studentsData = await studentsRes.json();
        setStudents(studentsData);
      }

      // Load assignments
      const assignmentsRes = await apiFetch("/api/mentors/assignments?pageNumber=1&pageSize=100");
      if (isAuthExpired(assignmentsRes)) {
        setErrorMessage("Session expired. Please log in again.");
        return;
      }
      if (!assignmentsRes.ok) {
        console.warn("Failed to load assignments:", assignmentsRes.status);
      } else {
        const assignmentsData = await assignmentsRes.json();
        const loadedAssignments = assignmentsData.items || [];
        setAssignments(loadedAssignments);

        // Debug: Log what we received to help diagnose the issue
        console.log("=== Assignment Data Debug ===");
        console.log("Full assignments response:", assignmentsData);
        console.log("Loaded assignments (items):", loadedAssignments);
        console.log("Students list:", studentsData);

        if (loadedAssignments.length > 0) {
          const firstAssignment = loadedAssignments[0];
          console.log("=== First Assignment Object ===");
          console.log("Full object:", firstAssignment);
          console.log("All keys:", Object.keys(firstAssignment));
          console.log("Values:", {
            userId: firstAssignment.userId,
            studentId: (firstAssignment as any).studentId,
            traineeId: (firstAssignment as any).traineeId,
            mentorId: firstAssignment.mentorId,
            id: (firstAssignment as any).id,
            student: (firstAssignment as any).student,
            trainee: (firstAssignment as any).trainee,
          });

          console.log("Available student IDs:", studentsData.map(s => ({ userId: s.userId, fullName: s.fullName })));
        }
      }
    } catch (error) {
      console.error("Error loading data:", error);
      setErrorMessage("Failed to load data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async () => {
    setErrorMessage("");
    setSuccessMessage("");

    if (!selectedMentor) {
      setErrorMessage("Please select a mentor");
      return;
    }

    if (!selectedStudent) {
      setErrorMessage("Please select a student");
      return;
    }

    const mentorName = mentors.find((m) => m.mentorId === parseInt(selectedMentor))?.fullName;
    const studentName = students.find((s) => s.userId === selectedStudent)?.fullName;

    try {
      setAssigning(true);

      const response = await apiFetch("/api/mentors/assign", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mentorId: parseInt(selectedMentor),
          userId: selectedStudent,
        }),
      });

      if (isAuthExpired(response)) {
        setErrorMessage("Session expired. Please log in again.");
        return;
      }

      if (!response.ok) {
        const errorData = await response.json();
        const errorMsg = errorData.error || errorData.message || "Failed to assign mentor";
        setErrorMessage(errorMsg);
        console.error("Assignment error response:", errorData);
        return;
      }

      const result = await response.json();

      if (result === true || result.success) {
        setSuccessMessage(
          `✓ ${mentorName} has been assigned to ${studentName}. Confirmation email sent to the student.`
        );

        // Reset selections and reload data
        setSelectedMentor("");
        setSelectedStudent("");
        await loadData();

        // Clear success message after 5 seconds
        setTimeout(() => setSuccessMessage(""), 5000);
      } else {
        setErrorMessage("Assignment failed. Please try again.");
      }
    } catch (error) {
      console.error("Error assigning mentor:", error);
      setErrorMessage(error instanceof Error ? error.message : "An unexpected error occurred");
    } finally {
      setAssigning(false);
    }
  };

  const getMentorName = (mentorId: number) => {
    return mentors.find((m) => m.mentorId === mentorId)?.fullName || "Unknown";
  };

  const getStudentName = (userId: string) => {
    return students.find((s) => s.userId === userId)?.fullName || "Unknown";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Error Alert */}
      {errorMessage && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
      )}

      {/* Success Alert */}
      {successMessage && (
        <Alert className="bg-green-50 border-green-200">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">{successMessage}</AlertDescription>
        </Alert>
      )}

      {/* Assignment Form */}
      <Card>
        <CardHeader>
          <CardTitle>Assign Mentor to Student</CardTitle>
          <CardDescription>
            Select a mentor and a paid student to create an assignment. A confirmation email will be sent to the student.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {mentors.length === 0 && (
            <Alert variant="default">
              <Info className="h-4 w-4" />
              <AlertDescription>
                No mentors available. Please add mentors first using the "Add Mentors" tab.
              </AlertDescription>
            </Alert>
          )}

          {students.length === 0 && (
            <Alert variant="default">
              <Info className="h-4 w-4" />
              <AlertDescription>
                No paid students available yet.
              </AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Mentor</label>
              <Select value={selectedMentor} onValueChange={setSelectedMentor}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a mentor..." />
                </SelectTrigger>
                <SelectContent>
                  {mentors.map((mentor) => (
                    <SelectItem key={mentor.mentorId} value={mentor.mentorId.toString()}>
                      {mentor.fullName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Select Student</label>
              <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a student..." />
                </SelectTrigger>
                <SelectContent>
                  {students.map((student) => (
                    <SelectItem key={student.userId} value={student.userId}>
                      {student.fullName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                onClick={handleAssign}
                disabled={assigning || !selectedMentor || !selectedStudent}
                className="w-full"
              >
                {assigning ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Assigning...
                  </>
                ) : (
                  "Assign Mentor"
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Assignments List */}
      <Card>
        <CardHeader>
          <CardTitle>All Assignments</CardTitle>
          <CardDescription>View and manage mentor-student assignments</CardDescription>
        </CardHeader>
        <CardContent>
          {assignments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No assignments yet. Create one above.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mentor</TableHead>
                    <TableHead>Student</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assignments.map((assignment, idx) => {
                    // Try different possible field names for student identifier
                    const studentId = assignment.userId || (assignment as any).studentId || (assignment as any).traineeId || (assignment as any).id;
                    const studentName = getStudentName(studentId);
                    const isUnknown = studentName === "Unknown" || !studentId;

                    return (
                      <TableRow key={idx} className={isUnknown ? "bg-amber-50" : ""}>
                        <TableCell className="font-medium">
                          {getMentorName(assignment.mentorId)}
                        </TableCell>
                        <TableCell className={isUnknown ? "text-amber-700 font-medium" : ""}>
                          {studentName}
                          {isUnknown && (
                            <div className="text-xs text-amber-600 mt-1">
                              ID: {studentId || "(no ID found)"}
                              <div className="text-xs mt-1">
                                Raw data: {JSON.stringify(assignment, null, 2)}
                              </div>
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                            Active
                          </span>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

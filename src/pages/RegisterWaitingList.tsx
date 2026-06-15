import { WaitingListForm } from "@/components/WaitingListForm";
import { useNavigate } from "react-router-dom";

const RegisterWaitingList = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900/50">
      <div className="w-full max-w-2xl px-4 sm:px-6">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-colors text-sm"
        >
          ← Back
        </button>
        <div className="bg-white dark:bg-slate-950 p-8 rounded-lg shadow-lg border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-foreground mb-2 text-center">
            Enroll for the Next Cohort
          </h2>
          <p className="text-sm text-foreground/70 text-center mb-6">
            Fill in your details to get started
          </p>
          <WaitingListForm />
        </div>
      </div>
    </div>
  );
};

export default RegisterWaitingList;

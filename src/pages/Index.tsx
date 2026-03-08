import { useStudentProfile } from "@/hooks/useStudentProfile";
import { Navigate } from "react-router-dom";
import Onboarding from "./Onboarding";

const Index = () => {
  const { profile } = useStudentProfile();

  if (profile) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Onboarding />;
};

export default Index;

import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { ProtectedRoute } from "@/components/protected-route";
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import AdminDashboard from "@/pages/admin-dashboard";
import StudentDashboard from "@/pages/student-dashboard";
import NotFound from "@/pages/not-found";
import { useLocation } from "wouter";
import { useEffect } from "react";

function AuthenticatedApp() {
  const { isAuthenticated, isAdmin, isStudent, isLoading } = useAuth();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      if (location === "/" || location === "/login" || location === "/signup") {
        if (isAdmin) {
          setLocation("/admin");
        } else if (isStudent) {
          setLocation("/dashboard");
        }
      }
    }
  }, [isAuthenticated, isAdmin, isStudent, location, setLocation, isLoading]);

  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/admin">
        <ProtectedRoute requireAdmin>
          <AdminDashboard />
        </ProtectedRoute>
      </Route>
      <Route path="/dashboard">
        <ProtectedRoute>
          {isStudent ? <StudentDashboard /> : <NotFound />}
        </ProtectedRoute>
      </Route>
      <Route path="/">
        {isAuthenticated ? (
          isAdmin ? (
            <ProtectedRoute requireAdmin>
              <AdminDashboard />
            </ProtectedRoute>
          ) : (
            <ProtectedRoute>
              <StudentDashboard />
            </ProtectedRoute>
          )
        ) : (
          <Login />
        )}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <AuthenticatedApp />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

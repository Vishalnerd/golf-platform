import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminPanelClient from "./AdminPanelClient";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const isAdminAuthenticated = cookieStore.get("admin_session")?.value === "1";

  if (!isAdminAuthenticated) {
    redirect("/admin/login");
  }

  return <AdminPanelClient />;
}

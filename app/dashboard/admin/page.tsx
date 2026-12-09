import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import { request } from "@/utils/request-server";
import { isAuthError } from "@/utils/request";
import { TUser } from "@/types";
import UsersList from "@/components/UsersList";

export const metadata: Metadata = {
  title: "Zoomment | Admin",
  description: "Admin panel - Manage users",
};

const SUPER_ADMIN_ROLE = 2;

const Admin: React.FC = async () => {
  // Invalid session -> request() redirects to /auth/logout.
  const profile: Pick<TUser, "role"> = await request({
    method: "GET",
    path: "/users/profile",
  });

  if (profile.role !== SUPER_ADMIN_ROLE) {
    notFound();
  }

  let users: TUser[];
  try {
    users = await request({
      method: "GET",
      path: "/users",
      logoutOnAuthError: false,
    });
  } catch (e) {
    if (isAuthError(e)) notFound();
    throw e;
  }

  return <UsersList users={users} />;
};

export default Admin;

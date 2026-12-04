"use server";

import { redirect } from "next/navigation";
import { assignStudents } from "@/lib/program-api";
import { getToken } from "@/lib/session";

export type AssignStudentsState = { error?: string };

export async function assignStudentsAction(
    programId: string,
    _prev: AssignStudentsState,
    formData: FormData,
): Promise<AssignStudentsState> {
    const token = await getToken();
    if (!token) redirect(`/login?from=/programs/${programId}`);

    const studentIds = formData.getAll("studentIds").map(String).filter(Boolean);

    await assignStudents(programId, studentIds, token);
    return {};
}
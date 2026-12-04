"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api";
import { createProgram } from "@/lib/program-api";
import { getToken } from "@/lib/session";
import { NewProgram } from "@/interfaces/program.interface";

export type ProgramFormState = {
    error?: string;
    values?: { name: string; code: string; credits: string };
};

const LOGIN_URL = "/login?from=/programs/new";

export async function createProgramAction(
    _prev: ProgramFormState,
    formData: FormData,
): Promise<ProgramFormState> {
    const token = await getToken();
    if (!token) redirect(LOGIN_URL);

    const name = String(formData.get("name") ?? "").trim();
    const code = String(formData.get("code") ?? "").trim();
    const creditsText = String(formData.get("credits") ?? "").trim();
    const values = { name, code, credits: creditsText };

    const program: NewProgram = { name, code, credits: Number(creditsText) };

    let id: string;
    try {
        ({ id } = await createProgram(program, token));
    } catch (error) {
        if (error instanceof ApiError && error.status === 401) redirect(LOGIN_URL);
        if (error instanceof ApiError && error.status === 409) {
            return { error: "Ya existe un programa con ese nombre o codigo", values };
        }
        if (error instanceof ApiError && error.status === 403) {
            return { error: "Solo un administrador puede crear programas", values };
        }
        return {
            error: error instanceof ApiError ? error.message : "Error inesperado, contacte a su admin",
            values,
        };
    }

    updateTag("programs");
    redirect(`/programs/${id}`);
}
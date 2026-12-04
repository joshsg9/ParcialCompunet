"use client";

import { useActionState } from "react";
import {
    assignStudentsAction,
    AssignStudentsState,
} from "@/app/(dashboard)/programs/[id]/actions";
import { SubmitButton } from "../form-ui/SubmitButton";

type StudentOption = { id: string; name: string; email: string };

const initialState: AssignStudentsState = {};

export const AssignStudentsForm = ({
    programId,
    students,
}: {
    programId: string;
    students: StudentOption[];
}) => {
    const [state, formAction, pending] = useActionState(
        assignStudentsAction.bind(null, programId),
        initialState,
    );

    return (
        <form action={formAction} className="grid max-w-xl gap-4">
            <h2 className="text-xl font-bold">Asignar estudiantes</h2>

            {students.length === 0 ? (
                <p className="text-sm text-slate-500">No hay estudiantes disponibles</p>
            ) : (
                <fieldset className="max-h-64 space-y-1 overflow-y-auto rounded border border-slate-300 bg-white p-3">
                    {students.map((student) => (
                        <label key={student.id} className="flex items-center gap-2 text-sm">
                            <input type="checkbox" name="studentIds" value={student.id} />
                            {student.name}
                            <span className="text-slate-400">({student.email})</span>
                        </label>
                    ))}
                </fieldset>
            )}

            {state.error && (
                <p role="alert" className="text-sm text-red-500">{state.error}</p>
            )}

            <SubmitButton pending={pending} pendingText="Asignando...">
                Asignar estudiantes
            </SubmitButton>
        </form>
    );
};
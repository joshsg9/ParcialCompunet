"use client";

import { useActionState } from "react";
import { createProgramAction, ProgramFormState } from "@/app/(dashboard)/programs/new/actions";
import { Input } from "../form-ui/Input";
import { SubmitButton } from "../form-ui/SubmitButton";

const initialState: ProgramFormState = {};

export const ProgramForm = () => {
    const [state, formAction, pending] = useActionState(createProgramAction, initialState);

    return (
        <form action={formAction} className="grid max-w-md gap-4">
            <Input label="Nombre" name="name" defaultValue={state.values?.name} />
            <Input label="Codigo" name="code" defaultValue={state.values?.code} />
            <Input label="Creditos" name="credits" type="number" defaultValue={state.values?.credits} />

            {state.error && (
                <p role="alert" className="text-sm text-red-500">{state.error}</p>
            )}

            <SubmitButton pending={pending} pendingText="Creando programa...">
                Crear programa
            </SubmitButton>
        </form>
    );
};
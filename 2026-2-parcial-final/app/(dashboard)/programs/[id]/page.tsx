import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProgram } from "@/lib/program-api";
import { getStudents } from "@/lib/student-api";
import { AssignStudentsForm } from "@/components/programs/AssignStudentsForm";

export async function generateMetadata({ params }: PageProps<"/programs/[id]">): Promise<Metadata> {
    const { id } = await params;
    const program = await getProgram(id);
    if (!program) return { title: "Programa no encontrado" };
    return { title: program.name };
}

async function ProgramDetail({ params }: Pick<PageProps<"/programs/[id]">, "params">) {
    const { id } = await params;
    const [program, allStudents] = await Promise.all([getProgram(id), getStudents()]);

    if (!program) notFound();

    const students = program.students ?? [];

    const enrolledIds = new Set(students.map((student) => student.id));
    const available = allStudents.filter((student) => !enrolledIds.has(student.id));

    return (
        <article className="space-y-6">
            <header className="space-y-2">
                <h1 className="text-2xl font-bold">{program.name}</h1>
                <p><span className="font-semibold">Codigo:</span> {program.code}</p>
                <p><span className="font-semibold">Creditos:</span> {program.credits}</p>
            </header>

            <section className="space-y-2">
                <h2 className="text-xl font-bold">Estudiantes</h2>
                {students.length > 0 ? (
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="p-3">Nombre</th>
                                <th className="p-3">Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((student) => (
                                <tr key={student.id} className="border-b border-slate-200 bg-white">
                                    <td className="p-3">{student.name}</td>
                                    <td className="p-3">{student.email}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p className="rounded-lg bg-white p-6 text-center text-slate-500">
                        Este programa no tiene estudiantes
                    </p>
                )}
            </section>

            <AssignStudentsForm
                programId={program.id}
                students={available.map(({ id, name, email }) => ({ id, name, email }))}
            />
        </article>
    );
}

export default function ProgramDetailPage({ params }: PageProps<"/programs/[id]">) {
    return (
        <Suspense fallback={<p>Cargando programa...</p>}>
            <ProgramDetail params={params} />
        </Suspense>
    );
}
import { notFound } from "next/navigation";
import { Simulator } from "@/components/simulator/Simulator";
import { moduleSchema } from "@/lib/lessonSchema";
import { lessons } from "@/lib/lessons";

export function generateStaticParams() {
  return moduleSchema.options.map(module => ({ module }));
}

export default async function PracticePage({ params }: { params: Promise<{ module: string }> }) {
  const result = moduleSchema.safeParse((await params).module);
  if (!result.success) notFound();
  return <Simulator key={result.data} {...lessons[result.data]} />;
}

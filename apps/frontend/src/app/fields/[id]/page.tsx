import { FieldDetailPageClient } from "@/components/pages/field-detail-page";

interface FieldDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function FieldDetailPage({ params }: FieldDetailPageProps) {
  const resolvedParams = await params;

  return <FieldDetailPageClient fieldId={resolvedParams.id} />;
}

import DocPage, { docMetadata, docParams, type DocProps } from "@/components/DocPage";

export const dynamicParams = false;
export const generateStaticParams = docParams;
export const generateMetadata = ({ params }: DocProps) => docMetadata("en", params);

export default function Page({ params }: DocProps) {
  return <DocPage lang="en" params={params} />;
}

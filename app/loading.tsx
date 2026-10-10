import LoadingIndicator from "@/components/LoadingIndicator";

export default function Loading() {
  return <main id="main-content" className="page-loading"><LoadingIndicator variant="page" label="Loading page…" /></main>;
}

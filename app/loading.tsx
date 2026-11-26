import LoadingIndicator from "@/components/LoadingIndicator";

export default function Loading() {
  return (
    <div className="min-h-screen bg-canvas">
      <main
        id="main-content"
        className="mx-auto flex min-h-screen max-w-[760px] items-center justify-center border-x border-line bg-surface px-4"
      >
        <LoadingIndicator variant="page" label="Loading page…" />
      </main>
    </div>
  );
}

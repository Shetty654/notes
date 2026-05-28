import { useParams } from "react-router-dom";
import { ContentLayout } from "../../../../components/Layout/content-layout";
import { useNote } from "../../../../features/notes/api/get-note";
import Spinner from "../../../../components/shared/UI/spinner/spinner";
import NoteView from "../../../../features/notes/components/note-view";
import PermissionsGate from "../../../../lib/permissions-gate";
import { SCOPES } from "../../../../config/permission-map";

const NoteRoute = () => {
    let params = useParams();
    const noteId  = params.noteId as string;
    const noteQuery = useNote(noteId!);
    
    if (noteQuery.isLoading) {
      return (
        <div className="flex h-full w-full items-center justify-center">
          <Spinner />
        </div>
      );
    }
  
    if (!noteQuery.data) {
      return (
        <div className="flex h-full w-full items-center justify-center text-gray-400">
          <p>Note not found</p>
        </div>
      );
    }
  
    const note = noteQuery.data;

    return <>
      <ContentLayout title={note.title}>
        <PermissionsGate scopes={[SCOPES.canEditOwnNote]}>
          <NoteView noteId={noteId} />
        </PermissionsGate>
      </ContentLayout>
    </>
  }
  
  export default NoteRoute;

import { ErrorBoundary } from 'react-error-boundary';
import { ContentLayout } from '../../../../components/Layout/content-layout';
import NoteList from '../../../../features/notes/components/note-list';
import { Outlet } from 'react-router-dom';
import PermissionsGate from '../../../../lib/permissions-gate';
import { SCOPES } from '../../../../config/permission-map';

const NotesRoute = () => {
  return (
    <div className='flex h-full'>
      <div className='border-r overflow-y-scroll no-scrollbar'>
      <ContentLayout title="My Notes">
        <PermissionsGate scopes={[SCOPES.canViewOwnNotes]}>
        {/* <ErrorBoundary fallback={<div>Failed to load notes</div>}> */}
          <NoteList/>
        {/* </ErrorBoundary> */}
        </PermissionsGate>
        
      </ContentLayout>
      </div>
      
      <div className='flex-1'>
        <Outlet/>
      </div>
    </div>
      
  );
};

export default NotesRoute;

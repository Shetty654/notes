
import { ErrorBoundary } from 'react-error-boundary';
import { ContentLayout } from '../../../../components/Layout/content-layout';
import NoteList from '../../../../features/notes/components/note-list';
import { Outlet } from 'react-router-dom';

const NotesRoute = () => {
  return (
    <div className='flex h-full'>
      <div className='border-r'>
      <ContentLayout title="My Notes">
        <ErrorBoundary fallback={<div>Failed to load folders</div>}>
          <NoteList/>
        </ErrorBoundary>
      </ContentLayout>
      </div>
      
      <div className='flex-1'>
        <Outlet/>
      </div>
    </div>
      
  );
};

export default NotesRoute;

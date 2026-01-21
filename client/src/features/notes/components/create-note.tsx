// CreateNote.tsx
import { useState } from "react";
import Button from "../../../components/shared/UI/Button";
import { Drawer, DrawerContent, DrawerFooter, DrawerHeader } from "../../../components/shared/UI/Drawer2";
import Switch from "../../../components/shared/UI/form/switch";
import { useCreateNote } from "../api/create-note";
import { MdOutlinePushPin } from "react-icons/md";
import { GoArchive } from "react-icons/go";
import React from "react";

interface createNoteProps{
  isOpen: boolean;
  onClose: ()=>void;
}

export const CreateNote = ({ isOpen, onClose }: createNoteProps) => {
  const [isArchived, setIsArchived] = useState(false);
  const [isPinned, setIsPinned] = useState(false);

  const createNote = useCreateNote();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    createNote.mutate({
      data: {
        title: formData.get('title') as string,
        content: formData.get('content') as string,
        isPinned: formData.get('pinned') === 'on',
        isArchived: formData.get('archived') === 'on',
      }
    });
  }

  return (
    <>
      <Drawer isOpen={isOpen} onClose={onClose}>
        <DrawerHeader title="Create Note" />
        <DrawerContent>
          <form id='create-note' onSubmit={handleSubmit} className="flex flex-col gap-3">
            <label htmlFor="title" className="my-1">Title</label>
            <input placeholder="Enter title" type="text" name='title' required className="outline-2 outline-blue-500 rounded-md p-2" />

            <label htmlFor="content" className="my-1">Content</label>
            <textarea name="content" placeholder="Whats on your mind?" rows={10} className="outline-2 outline-blue-500 rounded-md p-2" required minLength={5}></textarea>

            <div className="p-4 outline-2 outline-blue-500 rounded-md flex justify-between">
              <div className="flex gap-2 items-center">
                <MdOutlinePushPin className="w-10 h-10 p-2 rounded-lg bg-orange-400 invert" />
                <div className="flex flex-col">
                  <label htmlFor="pinned">Pin Note</label>
                  <small>Keep at top</small>
                </div>
              </div>
              <Switch name="pinned" isOn={isPinned} handleToggle={() => setIsPinned(!isPinned)} />
            </div>

            <div className="p-4 outline-2 outline-blue-500 rounded-md flex justify-between">
              <div className="flex gap-2 items-center">
                <GoArchive className="h-10 w-10 bg-green-400 invert p-2 rounded-lg"/>
                <div className="flex flex-col">
                  <label htmlFor="archived">Add to Archive</label>
                  <small>Save for later</small>
                </div>
              </div>
              <Switch name="archived" isOn={isArchived} handleToggle={() => setIsArchived(!isArchived)} />
            </div>
          </form>
        </DrawerContent>
        <DrawerFooter className="flex gap-2">
          <Button className="flex-1" label='Close' onClick={onClose} />
          <Button className="flex-1" label='Create Note' type='submit' form='create-note' />
        </DrawerFooter>
      </Drawer>
    </>
  );
};
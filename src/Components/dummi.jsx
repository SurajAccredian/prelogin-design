import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import jsPDF from 'jspdf';
function generateWordPressPassword(length) {
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]\:;?><,./-=";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return password;
}
const PDFDragDrop = () => {
  const [pages, setPages] = useState([
    { id: 1, name: 'Page 1', content: 'PDF Page 1' },
    { id: 2, name: 'Page 2', content: 'PDF Page 2' },
    { id: 3, name: 'Page 3', content: 'PDF Page 3' },
  ]);
  const onDragEnd = (result) => {
    if (!result.destination) {
      return;
    }
    const newPages = Array.from(pages);
    const [reorderedItem] = newPages.splice(result.source.index, 1);
    newPages.splice(result.destination.index, 0, reorderedItem);
    setPages(newPages);
  };
  const downloadPDF = () => {
    const doc = new jsPDF();
    pages.forEach((page) => {
      doc.addPage();
      doc.text(page.content, 10, 10);
    });
    doc.save('reordered-pages.pdf');
  };
  return (
    <div>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="pdf-pages">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef}>
              {pages.map((page, index) => (
                <Draggable key={page.id} draggableId={page.id.toString()} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                    >
                      <h3>{page.name}</h3>
                      <p>{page.content}</p>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
      <button onClick={downloadPDF}>Download PDF</button>
    </div>
  );
};
export default PDFDragDrop;
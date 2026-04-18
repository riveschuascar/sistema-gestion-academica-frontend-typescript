import { handleCourseSubmit } from "../handlers/submit.handlers.js";

export const createCourseForm = (formContainer: HTMLDivElement) => {
  formContainer.innerHTML = `
    <form id="modal-course-form">
      <label>Nombre<input id="modal-course-name" type="text" required /></label>
      <label>Código<input id="modal-course-code" type="text" required /></label>
      <label>Profesor<input id="modal-course-professor" type="text" required /></label>
      <label>Capacidad máxima<input id="modal-course-max-students" type="number" min="1" required /></label>
      <label>Estado<select id="modal-course-state" required>
        <option value="">Seleccione</option>
        <option value="open">Abierto</option>
        <option value="closed">Cerrado</option>
      </select></label>
      <div id="modal-course-error" class="error"></div>
      <button type="submit">Agregar curso</button>
    </form>
  `;

  const form = document.getElementById("modal-course-form") as HTMLFormElement;
  form.addEventListener("submit", handleCourseSubmit);
};
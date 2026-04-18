import { handleStudentSubmit } from "../handlers/submit.handlers.js";

export const createStudentForm = (formContainer: HTMLDivElement) => {
  formContainer.innerHTML = `
    <form id="modal-student-form">
      <label>Nombre<input id="modal-student-name" type="text" required /></label>
      <label>Correo<input id="modal-student-email" type="email" required /></label>
      <label>Edad<input id="modal-student-age" type="number" min="1" required /></label>
      <label>Carrera<input id="modal-student-career" type="text" required /></label>
      <label>Estado<select id="modal-student-status" required>
        <option value="">Seleccione</option>
        <option value="active">Activo</option>
        <option value="inactive">Inactivo</option>
      </select></label>
      <div id="modal-student-error" class="error"></div>
      <button type="submit">Agregar estudiante</button>
    </form>
  `;

  const form = document.getElementById("modal-student-form") as HTMLFormElement;
  form.addEventListener("submit", handleStudentSubmit);
};
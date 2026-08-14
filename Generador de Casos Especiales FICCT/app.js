// ============================================================
// APP.JS - Lógica completa de la aplicación
// ============================================================

// ============================================================
// 1. DIÁLOGOS
// ============================================================
const Dialog = {
  showMateriasPrerequisito(materias) {
    if (!materias || materias.length === 0) return;
    let html = '<p class="fw-bold text-truncate">Materias prerequisito</p>';
    materias.forEach(m => {
      html += `<p class="mt-0 mb-0 text-truncate text-start"><span class="fw-bold">${m.sigla}</span> ${m.nombre}</p>`;
    });
    Swal.fire({ html, showCancelButton: false, focusCancel: false });
  },
  showErrorRegistroEstudiante(errorsMap) {
    let html = '<p class="fw-bold text-truncate">Datos no validos</p>';
    for (let [key, value] of errorsMap) {
      html += `<p class="fw-bold mt-0 mb-0 text-start">${key}</p><p class="mt-0 mb-0 text-start">${value}</p>`;
    }
    Swal.fire({ html, showCancelButton: false, focusCancel: false });
  },
  showMessage(titulo, mensaje) {
    const html = `<p class="fw-bold">${titulo}</p><p class="mt-0 mb-0 text-truncate text-center">${mensaje}</p>`;
    Swal.fire({ html, showCancelButton: false, focusCancel: false });
  },
  showMessageError() {
    const html = `<p class="mt-0 mb-0 text-truncate text-center">Datos no validos</p>`;
    Swal.fire({ html, icon: 'error', showCancelButton: false, focusCancel: false });
  }
};

// ============================================================
// 2. STORAGE
// ============================================================
const StorageDatabase = {
  write(key, data) { localStorage.setItem(key, JSON.stringify(data)); },
  read(key) { const d = localStorage.getItem(key); return d ? JSON.parse(d) : undefined; },
  itExistTable(key) { return localStorage.getItem(key) !== null; },
  sortBySemestreAsc(semestres) {
    return semestres.slice().sort((a, b) => a.nivel - b.nivel);
  }
};

// ============================================================
// 3. TEMPLATE ENGINE
// ============================================================
const TemplateEngine = {
  renderLayoutContainer(...elements) {
    const root = document.querySelector('#app-root');
    root.innerHTML = '';
    elements.forEach(el => root.appendChild(el));
  },
  setTextNodeToHTMLElement(parent, selector, text) {
    const el = parent.querySelector(selector);
    if (el) el.append(document.createTextNode(text));
  },
  stringParagraphBoldTextCenter(text) {
    return `<p class="fw-bold text-center mt-4">${text}</p>`;
  }
};

// ============================================================
// 4. MODELOS
// ============================================================
const estadoMateriaColor = {
  aprobada: '#a3f3a3',
  inscrita: '#f5f571',
  casoespecial: '#fcacac',
  noinscrita: '#ffffff'
};

const CarreraModel = {
  TABLE_NAME_CARRERAS: 'carreras',
  TABLE_NAME_CARRERA: 'carrera',
  _carreras: [],
  
  get carreras() {
    if (this._carreras.length) return this._carreras;
    const carreras = FACULTAD_DATA.carreras.map(c => ({ 
      id: c.id, 
      nombre: c.nombre, 
      director: c.director 
    }));
    this._carreras = carreras;
    if (!StorageDatabase.itExistTable(this.TABLE_NAME_CARRERAS)) {
      this.writeCarreras(carreras);
    }
    return this._carreras;
  },
  
  writeCarreras(carreras) { 
    StorageDatabase.write(this.TABLE_NAME_CARRERAS, carreras); 
  },
  
  readCarreras() { 
    const d = StorageDatabase.read(this.TABLE_NAME_CARRERAS); 
    return d || []; 
  },
  
  write(carrera) { 
    StorageDatabase.write(this.TABLE_NAME_CARRERA, carrera); 
  },
  
  read() { 
    const d = StorageDatabase.read(this.TABLE_NAME_CARRERA); 
    return d; 
  }
};

const EstudianteModel = {
  TABLE_NAME: 'estudiante',
  write(estudiante) { StorageDatabase.write(this.TABLE_NAME, estudiante); },
  read() { const d = StorageDatabase.read(this.TABLE_NAME); return d; }
};

const FacultadResumeModel = {
  TABLE_NAME: 'facultad-resume',
  inmutables: ['facultad-resume', 'carreras'],
  write(f) { StorageDatabase.write(this.TABLE_NAME, f); },
  read() {
    let d = StorageDatabase.read(this.TABLE_NAME);
    if (!d) {
      d = { id: FACULTAD_DATA.id, nombre: FACULTAD_DATA.nombre, sigla: FACULTAD_DATA.sigla };
      this.write(d);
    }
    return d;
  }
};

// ============================================================
// 4.1. MALLA CURRICULAR MODEL
// ============================================================
const MallaCurricularModel = {
  _semestres: [],
  materiaEstado: 'aprobada',
  CANTIDAD_MATERIAS_MAXIMA: 7,
  CANTIDAD_CASOS_ESPECIALES: 6,
  
  get semestres() { return this._semestres; },
  
  clear() { this._semestres = []; this._carreraIdCargada = null; },
  
  persist() {
    const carrera = CarreraModel.read();
    if (carrera?.id) this.write(carrera.id, this._semestres, true);
  },
  
  _carreraIdCargada: null,

  getSemestres(carreraId) {
    const carrera = FACULTAD_DATA.carreras.find(c => c.id === carreraId);
    if (!carrera) {
      this._semestres = [];
      this._carreraIdCargada = null;
      return;
    }

    // Si ya tenemos en memoria la malla de esta misma carrera, no la tocamos:
    // así no se pierden las materias que el alumno ya marcó al navegar entre páginas.
    if (this._semestres.length > 0 && this._carreraIdCargada === carreraId) {
      return;
    }

    const freshSemestres = StorageDatabase.sortBySemestreAsc(carrera.mallaCurricular);

    if (StorageDatabase.itExistTable(carreraId)) {
      const savedSemestres = StorageDatabase.sortBySemestreAsc(this.read(carreraId));
      // Solo reconstruimos desde cero si cambió la ESTRUCTURA del pensum
      // (materias agregadas/quitadas), nunca por el estado marcado por el alumno.
      if (this._estructuraCambio(freshSemestres, savedSemestres)) {
        this._semestres = structuredClone(freshSemestres);
        this.write(carreraId, this._semestres, true);
      } else {
        this._semestres = savedSemestres;
      }
      this._carreraIdCargada = carreraId;
      return;
    }

    this.write(carreraId, freshSemestres);
    this._semestres = structuredClone(freshSemestres);
    this._carreraIdCargada = carreraId;
  },

  _estructuraCambio(freshSemestres, savedSemestres) {
    const stripEstado = (sems) => (sems || []).map(s => ({
      nivel: s.nivel,
      materias: (s.materias || []).map(m => m.sigla)
    }));
    return JSON.stringify(stripEstado(freshSemestres)) !== JSON.stringify(stripEstado(savedSemestres));
  },
  
  write(carreraId, semestres, isUpdate = false) {
    if (isUpdate || !StorageDatabase.itExistTable(carreraId)) {
      StorageDatabase.write(carreraId, semestres);
    }
  },
  
  read(carreraId) { 
    const d = StorageDatabase.read(carreraId); 
    return d || []; 
  },
  
  cantidadDeMaterias() {
    let inscrita = 0, aprobada = 0, casoespecial = 0, noinscrita = 0;
    this._semestres.forEach(s => s.materias.forEach(m => {
      if (m.estado === 'inscrita') inscrita++;
      else if (m.estado === 'aprobada') aprobada++;
      else if (m.estado === 'casoespecial') casoespecial++;
      else noinscrita++;
    }));
    return { inscrita, aprobada, casoespecial, noinscrita };
  },
  
  materiasRequisitosFaltantesParaCasoEspecial(text) {
    let siglas = text.split(',');
    let prerequisitos = [];
    this._semestres.forEach(s => s.materias.forEach(m => {
      if ((m.estado === 'inscrita' || m.estado === 'aprobada') && siglas.includes(m.sigla)) {
        siglas = siglas.filter(s => s !== m.sigla);
        prerequisitos.push(m);
      }
    }));
    return { 
      materiasPrerequisitos: this._getMaterias(siglas), 
      materiasInscritas: prerequisitos.some(m => m.estado === 'inscrita') 
    };
  },
  
  materiasRequisitosFaltantesParaInscripcion(text) {
    let siglas = text.split(',');
    this._semestres.forEach(s => s.materias.forEach(m => {
      if (m.estado === 'aprobada' && siglas.includes(m.sigla)) {
        siglas = siglas.filter(s => s !== m.sigla);
      }
    }));
    return this._getMaterias(siglas);
  },
  
  _getMaterias(siglas) {
    const res = [];
    this._semestres.forEach(s => s.materias.forEach(m => { 
      if (siglas.includes(m.sigla)) res.push(m); 
    }));
    return res;
  },
  
  initMateriasInscritaAprobada() {
    this._semestres.forEach(s => s.materias.forEach(m => { 
      if (m.estado === 'inscrita' || m.estado === 'casoespecial') m.estado = 'noinscrita'; 
    }));
  },
  
  initMateriasCasoEspecial() {
    this._semestres.forEach(s => s.materias.forEach(m => { 
      if (m.estado === 'casoespecial') m.estado = 'noinscrita'; 
    }));
  }
};

// ============================================================
// 4.2. MATERIA CASO ESPECIAL MODEL
// ============================================================
const MateriaCasoEspecialModel = {
  TABLE_NAME: 'materia_casoespecial',
  _materias: [],
  
  get materias() { return this._materias; },
  
  getMaterias() {
    this._materias = [];
    const list = [];
    
    MallaCurricularModel.semestres.forEach(s => {
      s.materias.forEach(m => {
        if (m.estado === 'casoespecial') {
          list.push({ 
            sigla: m.sigla, 
            nombre: m.nombre, 
            grupo: '', 
            prerequisito: m.prerequisito || [] 
          });
        }
      });
    });
    
    const saved = this.read();
    if (saved && saved.length > 0) {
      list.forEach(item => {
        const found = saved.find(s => s.sigla === item.sigla);
        if (found) item.grupo = found.grupo;
      });
    }
    
    this._materias = structuredClone(list);
  },
  
  write(data) { 
    StorageDatabase.write(this.TABLE_NAME, data); 
  },
  
  read() { 
    const d = StorageDatabase.read(this.TABLE_NAME); 
    return d || []; 
  },
  
  updateGrupo(sigla, grupo) {
    const materias = this.read();
    const found = materias.find(m => m.sigla === sigla);
    if (found) {
      found.grupo = grupo.toUpperCase();
      this.write(materias);
      const memItem = this._materias.find(m => m.sigla === sigla);
      if (memItem) memItem.grupo = grupo.toUpperCase();
    }
  },
  
  // Sincronizar con la malla
  sincronizarConMalla() {
    const materias = [];
    MallaCurricularModel.semestres.forEach(s => {
      s.materias.forEach(m => {
        if (m.estado === 'casoespecial') {
          materias.push({
            sigla: m.sigla,
            nombre: m.nombre,
            grupo: '',
            prerequisito: m.prerequisito || []
          });
        }
      });
    });
    const saved = this.read();
    if (saved && saved.length > 0) {
      materias.forEach(m => {
        const found = saved.find(s => s.sigla === m.sigla);
        if (found) m.grupo = found.grupo;
      });
    }
    this._materias = structuredClone(materias);
    this.write(materias);
  }
};

// ============================================================
// 4.5. CONTROL DE PREREQUISITOS (Switch)
// ============================================================
const PrerequisitosController = {
  _validarPrerequisitos: true,
  
  get validar() {
    return this._validarPrerequisitos;
  },
  
  set validar(valor) {
    this._validarPrerequisitos = valor;
  },
  
  toggle() {
    this._validarPrerequisitos = !this._validarPrerequisitos;
    return this._validarPrerequisitos;
  }
};

// ============================================================
// 5. MATERIA CARD
// ============================================================
class MateriaCard {
  constructor({ nombre, sigla, electiva, estado, prerequisito = [] }) {
    const template = document.querySelector('#cardMateria');
    const content = template.content.querySelector('.card-materia');
    this.component = content.cloneNode(true);
    
    const outNombre = this.component.querySelector('[data-materia-nombre]');
    const outSigla = this.component.querySelector('[data-materia-sigla]');
    
    outSigla.textContent = sigla;
    outNombre.textContent = nombre;
    
    this.component.setAttribute('id', sigla);
    this.component.setAttribute('data-electiva', String(electiva));
    this.component.setAttribute('data-materia-estado', 'noinscrita');
    this.component.setAttribute('data-prerequisito', prerequisito.toString());
    
    if (estado) {
      this._updateCardMateriaEstado(estado);
    } else {
      this.component.style.backgroundColor = '#ffffff';
      this.component.style.borderColor = '#666';
    }
    
    this.component.addEventListener('click', () => this._toggleCard());
  }

  _updateCardMateriaEstado(materiaEstado) {
    this.component.setAttribute('data-materia-estado', materiaEstado);
    
    const colors = {
      aprobada: { bg: '#a3f3a3', border: '#2d8f2d' },
      inscrita: { bg: '#f5f571', border: '#b8b830' },
      casoespecial: { bg: '#fcacac', border: '#c0392b' },
      noinscrita: { bg: '#ffffff', border: '#666' }
    };
    
    const color = colors[materiaEstado] || colors.noinscrita;
    this.component.style.backgroundColor = color.bg;
    this.component.style.borderColor = color.border;
  }

  _toggleCard() {
    const sigla = this.component.getAttribute('id') || '';
    const estadoActual = this.component.getAttribute('data-materia-estado') || 'noinscrita';
    const electiva = this.component.getAttribute('data-electiva') === 'true';
    const prereq = this.component.getAttribute('data-prerequisito') || '';
    const modoSeleccion = MallaCurricularModel.materiaEstado;
    const carrera = CarreraModel.read();

    // Si el modo actual es igual al estado de la card, la desmarcamos
    if (estadoActual === modoSeleccion) {
      this._updateCardMateriaEstado('noinscrita');
      this._updateEstadoMateriaModel(sigla, 'noinscrita');
      MallaCurricularModel.persist();
      
      // Si se desmarca una materia de caso especial, actualizar MateriaCasoEspecialModel
      if (estadoActual === 'casoespecial') {
        const materias = MateriaCasoEspecialModel.read();
        if (materias && materias.length > 0) {
          const filtered = materias.filter(m => m.sigla !== sigla);
          MateriaCasoEspecialModel.write(filtered);
          MateriaCasoEspecialModel._materias = filtered;
        }
      }
      return;
    }

    // Si la card ya tiene otro estado diferente, no hacemos nada
    if (estadoActual !== 'noinscrita') {
      return;
    }

    // Validar caso especial
    if (modoSeleccion === 'casoespecial') {
      const semestre = MallaCurricularModel.semestres.find(s => s.materias.some(m => m.sigla === sigla));
      if (semestre && semestre.nivel < 4) {
        Dialog.showMessage('Mensaje', 'Solo materias a partir de 4to semestre pueden ser caso especial');
        return;
      }
      if (electiva) {
        Dialog.showMessage('Mensaje', 'No puede seleccionar materias electivas como caso especial');
        return;
      }
    }

    // Validar límite de materias
    if (!this._canInscribirMateria(modoSeleccion)) {
      Dialog.showMessage('Mensaje', 'No puede inscribir mas de 7 materias');
      return;
    }

    // Validar prerequisitos (solo si el Switch está activado)
    if (PrerequisitosController.validar) {
      if (modoSeleccion === 'inscrita' || modoSeleccion === 'aprobada') {
        const faltantes = MallaCurricularModel.materiasRequisitosFaltantesParaInscripcion(prereq);
        if (faltantes.length > 0) {
          Dialog.showMateriasPrerequisito(faltantes);
          return;
        }
      }

      if (modoSeleccion === 'casoespecial') {
        const result = MallaCurricularModel.materiasRequisitosFaltantesParaCasoEspecial(prereq);
        if (result.materiasPrerequisitos.length > 0) {
          Dialog.showMateriasPrerequisito(result.materiasPrerequisitos);
          return;
        }
        if (result.materiasPrerequisitos.length === 0 && !result.materiasInscritas) {
          Dialog.showMessage('Mensaje', 'Inscripcion normal');
          return;
        }
      }
    }

    // Asignar el nuevo estado
    this._updateCardMateriaEstado(modoSeleccion);
    this._updateEstadoMateriaModel(sigla, modoSeleccion);
    MallaCurricularModel.persist();
    
    // Si es caso especial, guardar en MateriaCasoEspecialModel
    if (modoSeleccion === 'casoespecial') {
      let materiaCompleta = null;
      MallaCurricularModel.semestres.forEach(s => {
        s.materias.forEach(m => {
          if (m.sigla === sigla) {
            materiaCompleta = m;
          }
        });
      });
      if (materiaCompleta) {
        let materias = MateriaCasoEspecialModel.read();
        if (!materias || materias.length === 0) {
          materias = [];
        }
        const exists = materias.some(m => m.sigla === sigla);
        if (!exists) {
          materias.push({
            sigla: materiaCompleta.sigla,
            nombre: materiaCompleta.nombre,
            grupo: '',
            prerequisito: materiaCompleta.prerequisito || []
          });
          MateriaCasoEspecialModel.write(materias);
          MateriaCasoEspecialModel._materias = materias;
        }
      }
    }
  }

  _canInscribirMateria(materiaEstado) {
    const inc = materiaEstado === 'inscrita' ? 1 : 0;
    const cas = materiaEstado === 'casoespecial' ? 1 : 0;
    const { inscrita, casoespecial } = MallaCurricularModel.cantidadDeMaterias();
    return (casoespecial + cas <= 6) && (casoespecial + cas + inscrita + inc <= 7);
  }

  _updateEstadoMateriaModel(sigla, estado) {
    MallaCurricularModel.semestres.forEach(s => {
      s.materias.forEach(m => {
        if (m.sigla === sigla) {
          m.estado = estado;
        }
      });
    });
  }

  get componentElement() { return this.component; }
}

// ============================================================
// 6. MATERIA CASO ESPECIAL FORM
// ============================================================
class MateriaCasoEspecialForm {
  constructor({ nombre, sigla, grupo }) {
    const template = document.querySelector('#divMateriaCasoEspecialForm');
    const content = template.content.querySelector('.row');
    this.component = content.cloneNode(true);
    const out = this.component.querySelector('#outMateriaCasoEspecial');
    const input = this.component.querySelector('#inputGrupoCasoEspecial');
    out.textContent = nombre;
    input.id = sigla;
    input.value = grupo;
    input.addEventListener('blur', (e) => {
      const val = e.target.value.trim();
      if (val.length > 0) {
        MateriaCasoEspecialModel.updateGrupo(sigla, val.toUpperCase());
      }
    });
  }
  get componentElement() { return this.component; }
}

// ============================================================
// 7. PÁGINAS
// ============================================================
class EstudiantePage {
  constructor() {
    const template = document.querySelector('#formularioEstudiante');
    const content = template.content.querySelector('#containerFormularioEstudiante');
    this.component = content.cloneNode(true);
    document.title = 'Registrar estudiante FICCT 💻';

    this.selectCarreras = this.component.querySelector('#selectCarreras');
    this.inputDirector = this.component.querySelector('#inputDirectorCarrera');
    this.btnGuardar = this.component.querySelector('#btnGuardarEstudiante');
    this.btnNuevo = this.component.querySelector('#btnNuevoEstudiante');

    const carreras = FACULTAD_DATA.carreras.map(c => ({
      id: c.id,
      nombre: c.nombre,
      director: c.director
    }));
    
    const selected = CarreraModel.read();
    this._inflaterSelectCarreras(carreras, selected);
    
    this.btnGuardar.addEventListener('click', () => this._saveFormData());
    this.btnNuevo.addEventListener('click', () => this._nuevoEstudiante());
    this.selectCarreras.addEventListener('change', (e) => {
      const carrera = carreras.find(c => c.id === e.target.value);
      if (carrera) {
        this.inputDirector.value = carrera.director;
        CarreraModel.write({ id: carrera.id, nombre: carrera.nombre, director: carrera.director });
        MallaCurricularModel.clear();
      }
    });
    this._setFormData();
  }

  _inflaterSelectCarreras(carreras, selected) {
    this.selectCarreras.innerHTML = '';
    const selectedId = selected?.id || '';
    let selectedCarrera = null;

    carreras.forEach(carrera => {
      const option = document.createElement('option');
      option.value = carrera.id;
      option.text = carrera.nombre;
      if (selectedId === carrera.id) {
        option.selected = true;
        selectedCarrera = carrera;
      }
      this.selectCarreras.appendChild(option);
    });

    if (!selectedCarrera && carreras.length > 0) {
      selectedCarrera = carreras[0];
      this.selectCarreras.value = selectedCarrera.id;
    }

    if (selectedCarrera) {
      this.inputDirector.value = selectedCarrera.director;
      CarreraModel.write({ 
        id: selectedCarrera.id, 
        nombre: selectedCarrera.nombre, 
        director: selectedCarrera.director 
      });
    }
  }

  _getDirector(id) {
    const c = FACULTAD_DATA.carreras.find(c => c.id === id);
    return c ? c.director : '';
  }

  _removeDataLocalStorage() {
    for (const key in localStorage) {
      if (!FacultadResumeModel.inmutables.includes(key)) localStorage.removeItem(key);
    }
  }

  _nuevoEstudiante() {
    this._removeDataLocalStorage();
    ['#inputNombres', '#inputApellidos', '#inputCarnet', '#inputRegistro', '#inputCelular'].forEach(id => {
      const el = this.component.querySelector(id);
      if (el) el.value = '';
    });
    MallaCurricularModel.materiaEstado = 'aprobada';
    
    const carreras = FACULTAD_DATA.carreras;
    if (carreras.length > 0) {
      this.selectCarreras.value = carreras[0].id;
      this.inputDirector.value = carreras[0].director;
      CarreraModel.write({ id: carreras[0].id, nombre: carreras[0].nombre, director: carreras[0].director });
      MallaCurricularModel.clear();
    }
  }

  _setFormData() {
    const est = EstudianteModel.read();
    if (!est) return;
    this.component.querySelector('#inputNombres').value = est.nombres || '';
    this.component.querySelector('#inputApellidos').value = est.apellidos || '';
    this.component.querySelector('#inputCarnet').value = est.numeroCarnet || '';
    this.component.querySelector('#inputRegistro').value = est.numeroRegistro || '';
    this.component.querySelector('#inputCelular').value = est.numeroCelular || '';
    this.inputDirector.value = est.director || '';
  }

  _saveFormData() {
    const nombres = this.component.querySelector('#inputNombres').value.trim().toUpperCase();
    const apellidos = this.component.querySelector('#inputApellidos').value.trim().toUpperCase();
    const carnet = this.component.querySelector('#inputCarnet').value.trim();
    const registro = this.component.querySelector('#inputRegistro').value.trim();
    const celular = this.component.querySelector('#inputCelular').value.trim();
    const director = this.inputDirector.value.trim();
    const errors = new Map();
    
    if (nombres.length < 1 || nombres.length > 30) errors.set('Nombres', 'Letras min 1, max 30');
    if (apellidos.length < 1 || apellidos.length > 30) errors.set('Apellidos', 'Letras min 1, max 30');
    if (carnet.length < 6 || carnet.length > 9) errors.set('Carnet', 'Letras min 6, max 9');
    if (registro.length < 6 || registro.length > 9) errors.set('Nro Registro', 'Letras min 6, max 9');
    if (celular.length < 8 || celular.length > 9) errors.set('Celular', 'Letras min 8, max 9');
    if (director.length < 1 || director.length > 100) errors.set('Director', 'Letras min 1, max 100');
    
    if (errors.size) { Dialog.showErrorRegistroEstudiante(errors); return; }
    
    const estudiante = {
      nombres, apellidos, numeroCarnet: carnet, numeroRegistro: registro, numeroCelular: celular,
      director, nombresApellidos: nombres + ' ' + apellidos, apellidosNombres: apellidos + ' ' + nombres
    };
    EstudianteModel.write(estudiante);
    
    const carreraId = this.selectCarreras.value;
    const c = FACULTAD_DATA.carreras.find(c => c.id === carreraId);
    if (c) { 
      CarreraModel.write({ id: c.id, nombre: c.nombre, director: c.director }); 
      MallaCurricularModel.clear();
    }
    window.location.hash = '#/mallacurricular';
  }

  get componentElement() { return this.component; }
}

// ============================================================
// 8. MALLA CURRICULAR PAGE
// ============================================================
class MallaCurricularPage {
  constructor() {
    const template = document.querySelector('#mallacurricular');
    const content = template.content.querySelector('#containerMallacurricular');
    this.component = content.cloneNode(true);
    document.title = 'Malla curricular FICCT 💻';
    const carrera = CarreraModel.read();
    const estudiante = EstudianteModel.read();
    if (!carrera || !estudiante) {
      this.component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('Registrar datos del estudiante');
      return;
    }
    this._setHeader(carrera, estudiante);
    this._crearBarraAcciones(carrera);
    
    const container = this.component.querySelector('#containerRows');
    const estadoContainer = this.component.querySelector('#materiaEstado');
    estadoContainer.addEventListener('click', (e) => this._setValueMateriaEstado(e.target));
    this._setupSwitchInfo(carrera);
    this._setCaseEspecialOptionVisibility(carrera.id);
    this._checkedValueMateriaEstado(MallaCurricularModel.materiaEstado, estadoContainer);
    MallaCurricularModel.getSemestres(carrera.id);
    
    // Sincronizar materias de caso especial
    MateriaCasoEspecialModel.sincronizarConMalla();
    
    this._renderMallaCurricular(container, MallaCurricularModel.semestres);
  }

  _setHeader(carrera, estudiante) {
    this.component.querySelector('#outCarreraNombre').textContent = carrera.nombre;
    this.component.querySelector('#outCarreraEstudiante').textContent = estudiante.nombresApellidos;
  }

  _crearBarraAcciones(carrera) {
    try {
      const headerContainer = this.component.querySelector('.text-center');
      if (!headerContainer) return;

      const actionBar = document.createElement('div');
      actionBar.className = 'd-flex flex-wrap justify-content-center align-items-center gap-2 mt-2 mb-3';
      actionBar.style.borderTop = '1px solid rgba(255,255,255,0.1)';
      actionBar.style.paddingTop = '8px';

      const btnEliminar = this._crearBoton('🗑️ Eliminar materias seleccionadas', 'btn-outline-danger', () => {
        this._eliminarMateriasSeleccionadas();
      });
      actionBar.appendChild(btnEliminar);

      const btnRegistrar = this._crearBoton('📝 Registrar casos especiales', 'btn-outline-primary', () => {
        window.location.hash = '#/boletacasoespecial';
      });
      actionBar.appendChild(btnRegistrar);

      const btnImprimir = this._crearBoton('🖨️ Imprimir malla', 'btn-outline-success', () => {
        window.print();
      });
      actionBar.appendChild(btnImprimir);

      headerContainer.appendChild(actionBar);

    } catch (e) {
      console.warn('No se pudo crear la barra de acciones', e);
    }
  }

  _crearBoton(texto, clase, onClick) {
    const btn = document.createElement('button');
    btn.className = `btn btn-sm ${clase}`;
    btn.textContent = texto;
    btn.addEventListener('click', onClick);
    return btn;
  }

  _eliminarMateriasSeleccionadas() {
    const cardsSeleccionadas = this.component.querySelectorAll('.card-materia[data-materia-estado]:not([data-materia-estado="noinscrita"])');
    
    if (cardsSeleccionadas.length === 0) {
      Dialog.showMessage('Mensaje', 'No hay materias seleccionadas para eliminar');
      return;
    }

    Swal.fire({
      title: '¿Eliminar materias seleccionadas?',
      text: `Se eliminarán ${cardsSeleccionadas.length} materia(s) seleccionada(s).`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        cardsSeleccionadas.forEach(card => {
          const sigla = card.getAttribute('id') || '';
          card.setAttribute('data-materia-estado', 'noinscrita');
          card.style.backgroundColor = '#ffffff';
          card.style.borderColor = '#666';
          MallaCurricularModel.semestres.forEach(s => {
            s.materias.forEach(m => {
              if (m.sigla === sigla) {
                m.estado = 'noinscrita';
              }
            });
          });
        });
        MallaCurricularModel.persist();
        MateriaCasoEspecialModel.write([]);
        MateriaCasoEspecialModel._materias = [];
        Dialog.showMessage('Éxito', `Se eliminaron ${cardsSeleccionadas.length} materia(s) seleccionada(s)`);
      }
    });
  }

  _checkedValueMateriaEstado(estado, container) {
    container.querySelectorAll('input').forEach(inp => { if (inp.id === estado) inp.checked = true; });
  }

  _setValueMateriaEstado(el) {
    if (el.nodeName === 'INPUT') {
      const val = el.value;
      MallaCurricularModel.materiaEstado = val;
      if (val === 'aprobada') {
        MallaCurricularModel.initMateriasInscritaAprobada();
        this._resetCards('inscrita');
        this._resetCards('casoespecial');
        MateriaCasoEspecialModel.write([]);
        MateriaCasoEspecialModel._materias = [];
      } else if (val === 'inscrita') {
        MallaCurricularModel.initMateriasCasoEspecial();
        this._resetCards('casoespecial');
      }
    }
  }

  _setCaseEspecialOptionVisibility(carreraId) {
    const allowedCarreras = ['redes', 'sistemas', 'informatica'];
    const isAllowed = allowedCarreras.includes(carreraId);
    const caseEspecialContainer = this.component.querySelector('#casoEspecialContainer');
    if (caseEspecialContainer) {
      caseEspecialContainer.style.display = isAllowed ? 'inline-flex' : 'none';
    }
    if (!isAllowed && MallaCurricularModel.materiaEstado === 'casoespecial') {
      MallaCurricularModel.materiaEstado = 'aprobada';
      const estadoContainer = this.component.querySelector('#materiaEstado');
      this._checkedValueMateriaEstado('aprobada', estadoContainer);
    }
  }

_setupSwitchInfo(carrera) {
  const allowedCarreras = ['redes', 'sistemas', 'informatica'];
  const isAllowed = allowedCarreras.includes(carrera.id);
  const infoBox = this.component.querySelector('#materiaEstadoInfo');
  if (!infoBox) return;

  if (!isAllowed) {
    infoBox.style.display = 'none';
    return;
  }

  infoBox.style.display = '';
  infoBox.innerHTML = `
    <div class="switch-info-bar d-flex justify-content-center align-items-center">
      <div class="form-check form-switch mb-0">
        <input class="form-check-input cursorpointer" type="checkbox" role="switch" id="inputValidacionPrerequisito" ${PrerequisitosController.validar ? 'checked' : ''}>
        <label id="labelValidacionPrerequisito" class="form-check-label text-white mb-0" for="inputValidacionPrerequisito">
          ${PrerequisitosController.validar ? '🔘 Procesar validando prerequisitos' : '⚪ Sin validación de prerequisitos'}
        </label>
      </div>
    </div>
  `;

  const checkbox = this.component.querySelector('#inputValidacionPrerequisito');
  const label = this.component.querySelector('#labelValidacionPrerequisito');
  if (checkbox && label) {
    checkbox.addEventListener('change', () => {
      const isChecked = checkbox.checked;
      PrerequisitosController.validar = isChecked;
      label.textContent = isChecked
        ? '🔘 Procesar validando prerequisitos'
        : '⚪ Sin validación de prerequisitos';
    });
  }
}

  _resetCards(estado) {
    const cards = this.component.querySelectorAll(`div[data-materia-estado="${estado}"]`);
    cards.forEach(el => {
      el.setAttribute('data-materia-estado', 'noinscrita');
      el.style.backgroundColor = '#ffffff';
      el.style.borderColor = '#666';
    });
    MallaCurricularModel.semestres.forEach(s => {
      s.materias.forEach(m => {
        if (m.estado === estado) {
          m.estado = 'noinscrita';
        }
      });
    });
    MallaCurricularModel.persist();
  }

  _renderMallaCurricular(container, semestres) {
    let bg = false;
    let materiasElectivas = [];

    const semestresNormales = semestres.map(sem => {
      const normales = sem.materias.filter(m => !m.electiva);
      const electivas = sem.materias.filter(m => m.electiva);
      materiasElectivas = materiasElectivas.concat(electivas);
      return { ...sem, materias: normales };
    });

    semestresNormales.sort((a, b) => a.nivel - b.nivel);

    semestresNormales.forEach(sem => {
      if (sem.materias.length === 0) return;
      
      const backgroundColorSemestre = bg ? '' : ' bg-body-secondary';
      bg = !bg;
      
      const divRowSemestre = document.createElement('div');
      divRowSemestre.setAttribute('class', 'row justify-content-center' + backgroundColorSemestre);
      
      const tituloSemestre = document.createElement('div');
      tituloSemestre.setAttribute('class', 'col-12 text-center fw-bold mt-2 text-white');
      tituloSemestre.textContent = `📚 Semestre ${sem.nivel}`;
      divRowSemestre.appendChild(tituloSemestre);

      const divMaterias = document.createElement('div');
      divMaterias.setAttribute('class', 'col-12 text-center');
      
      sem.materias.forEach(materia => {
        const card = new MateriaCard(materia);
        divMaterias.appendChild(card.componentElement);
      });
      
      divRowSemestre.appendChild(divMaterias);
      container.appendChild(divRowSemestre);
    });

    if (materiasElectivas.length > 0) {
      const divRowElectivas = document.createElement('div');
      divRowElectivas.setAttribute('class', 'row justify-content-center bg-body-secondary');
      
      const tituloElectivas = document.createElement('div');
      tituloElectivas.setAttribute('class', 'col-12 text-center fw-bold mt-2 text-warning');
      tituloElectivas.textContent = '⚡ Materias Electivas';
      divRowElectivas.appendChild(tituloElectivas);

      const divMaterias = document.createElement('div');
      divMaterias.setAttribute('class', 'col-12 text-center');
      
      materiasElectivas.forEach(materia => {
        const card = new MateriaCard(materia);
        divMaterias.appendChild(card.componentElement);
      });
      
      divRowElectivas.appendChild(divMaterias);
      container.appendChild(divRowElectivas);
    }
  }

  get componentElement() { return this.component; }
}

// ============================================================
// 9. CASO ESPECIAL PAGE
// ============================================================
class CasoEspecialePage {
  constructor() {
    const template = document.querySelector('#materiaCasosEspeciales');
    const content = template.content.querySelector('#containerMateriaCasosEspeciales');
    this.component = content.cloneNode(true);
    document.title = 'Registrar grupo de casos especiales FICCT 💻';
    
    const carrera = CarreraModel.read();
    if (!carrera) { 
      this.component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('Registrar estudiante'); 
      return; 
    }
    
    MallaCurricularModel.getSemestres(carrera.id);
    
    // Obtener materias de caso especial
    MateriaCasoEspecialModel.getMaterias();
    let materias = MateriaCasoEspecialModel.materias;
    
    // Si no hay materias en el modelo, buscar directamente en la malla
    if (materias.length === 0) {
      MallaCurricularModel.semestres.forEach(s => {
        s.materias.forEach(m => {
          if (m.estado === 'casoespecial') {
            materias.push({
              sigla: m.sigla,
              nombre: m.nombre,
              grupo: '',
              prerequisito: m.prerequisito || []
            });
          }
        });
      });
      if (materias.length > 0) {
        MateriaCasoEspecialModel._materias = structuredClone(materias);
        MateriaCasoEspecialModel.write(materias);
      }
    }
    
    if (materias.length === 0) {
      this.component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('No hay materias seleccionadas como caso especial');
      return;
    }
    
    const cardContainer = this.component.querySelector('#cardMateriaCasoEspecial');
    const btnGuardar = this.component.querySelector('#btnGuardarCasosEspeciales');
    
    // Renderizar formularios para cada materia
    materias.forEach(m => {
      const form = new MateriaCasoEspecialForm(m);
      cardContainer.appendChild(form.componentElement);
    });
    
    btnGuardar.addEventListener('click', () => {
      let ok = true;
      materias.forEach(m => { 
        if (m.grupo.trim() === '' || m.grupo.length > 3) ok = false; 
      });
      if (!ok) { 
        Dialog.showMessage('Datos no validos', 'Insertar grupos para cada materia (máximo 3 caracteres)'); 
        return; 
      }
      MateriaCasoEspecialModel.write(materias);
      MallaCurricularModel.persist();
      window.location.hash = '#/carta';
    });
  }

  get componentElement() { return this.component; }
}

// ============================================================
// 10. CARTA REPORTE
// ============================================================
class CartaReporte {
  constructor() {
    const template = document.querySelector('#carta');
    const content = template.content.querySelector('#containerCarta');
    this.component = content.cloneNode(true);
    document.title = 'Carta a director de carrera FICCT 💻';
    const carrera = CarreraModel.read();
    if (!carrera) { 
      this.component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('Registrar estudiante'); 
      return; 
    }
    MallaCurricularModel.getSemestres(carrera.id);
    const { casoespecial, inscrita } = MallaCurricularModel.cantidadDeMaterias();
    if (casoespecial === 0 || inscrita === 0) {
      this.component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('Registrar materias');
      return;
    }
    const facultad = FacultadResumeModel.read();
    const estudiante = EstudianteModel.read();
    const materias = MateriaCasoEspecialModel.read();
    this._setHeader(facultad, carrera, estudiante);
    this._setFooter(estudiante);
    this._createBoleta(materias);
  }

  _setHeader(facultad, carrera, estudiante) {
    if (!carrera || !facultad || !estudiante) return;
    this.component.querySelector('#outCarreraDirector').textContent = estudiante.director;
    TemplateEngine.setTextNodeToHTMLElement(this.component, '#outCarreraNombre', carrera.nombre);
    TemplateEngine.setTextNodeToHTMLElement(this.component, '#outLugarFecha', new Date().toLocaleDateString('es-BO'));
    TemplateEngine.setTextNodeToHTMLElement(this.component, '#outCarreraSigla', facultad.sigla + ' - UAGRM');
  }

  _setFooter(estudiante) {
    if (!estudiante) return;
    TemplateEngine.setTextNodeToHTMLElement(this.component, '#outEstudianteCarta', estudiante.nombresApellidos);
    TemplateEngine.setTextNodeToHTMLElement(this.component, '#outRegistroCarta', estudiante.numeroRegistro);
    TemplateEngine.setTextNodeToHTMLElement(this.component, '#outCelularCarta', estudiante.numeroCelular);
    TemplateEngine.setTextNodeToHTMLElement(this.component, '#outCarnetCarta', estudiante.numeroCarnet);
  }

  _createBoleta(materias) {
    const table = this.component.querySelector('#boletaInscripcionCarta');
    const tbody = document.createElement('tbody');
    let rows = '';
    materias.forEach((m, i) => {
      rows += `<tr><th scope="row">${i+1}</th><td>${m.nombre}</td><td class="text-center">${m.sigla}</td><td class="text-center">${m.grupo}</td></tr>`;
    });
    tbody.innerHTML = rows;
    table.appendChild(tbody);
  }

  get componentElement() { return this.component; }
}

// ============================================================
// 11. BOLETA INSCRIPCION REPORTE
// ============================================================
class BoletaInscripcionReporte {
  constructor() {
    const template = document.querySelector('#boletaInscripcion');
    const content = template.content.querySelector('#containerBoletaInscripcion');
    this.component = content.cloneNode(true);
    document.title = 'Boleta de inscripcion FICCT 💻';
    const carrera = CarreraModel.read();
    if (!carrera) { 
      this.component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('Registrar estudiante'); 
      return; 
    }
    MallaCurricularModel.getSemestres(carrera.id);
    const { casoespecial, inscrita } = MallaCurricularModel.cantidadDeMaterias();
    if (casoespecial === 0 || inscrita === 0) {
      this.component.innerHTML = TemplateEngine.stringParagraphBoldTextCenter('Registrar materias');
      return;
    }
    const facultad = FacultadResumeModel.read();
    const estudiante = EstudianteModel.read();
    const materias = MateriaCasoEspecialModel.read();
    this._setHeader(estudiante, facultad);
    this._createBoleta(materias);
  }

  _setHeader(estudiante, facultad) {
    if (!estudiante || !facultad) return;
    this.component.querySelector('#outNombreFacultad').textContent = facultad.nombre;
    this.component.querySelector('#outEstudianteBoleta').textContent = estudiante.apellidosNombres;
    this.component.querySelector('#outNumeroCarnetBoleta').textContent = estudiante.numeroCarnet;
    const fechaEl = this.component.querySelector('#outFechaBoleta');
    if (fechaEl) fechaEl.textContent = 'Santa Cruz de la Sierra, ' + new Date().toLocaleDateString('es-BO');
    const regEl = this.component.querySelector('#outNumeroRegistroBoletaInscripcion');
    this._createNumeroRegistro(regEl, estudiante.numeroRegistro);
  }

  _createNumeroRegistro(container, num) {
    container.textContent = (num || '').toString().split('').join(' ');
  }

  _createBoleta(materias) {
    const table = this.component.querySelector('#boletaInscripcionCasoEspecial');
    const thead = table.querySelector('thead');
    table.innerHTML = '';
    if (thead) {
      table.appendChild(thead);
    } else {
      const newThead = document.createElement('thead');
      newThead.innerHTML = `
        <tr>
          <th class="text-center" style="width:10%;">N</th>
          <th class="text-center" style="width:70%;">Sigla materia</th>
          <th class="text-center" style="width:20%;">Grupo</th>
        </tr>
      `;
      table.appendChild(newThead);
    }
    
    const tbody = document.createElement('tbody');
    let rows = '';
    const totalSlots = 7;
    const filledSlots = materias.length;
    
    materias.forEach((m, i) => {
      rows += `
        <tr class="text-center">
          <th scope="row">${i+1}</th>
          <td class="fw-bold">${m.sigla}</td>
          <td class="fw-bold">${m.grupo}</td>
        </tr>
      `;
    });
    
    for (let i = filledSlots; i < totalSlots; i++) {
      rows += `
        <tr class="text-center">
          <th scope="row">${i+1}</th>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
        </tr>
      `;
    }
    
    tbody.innerHTML = rows;
    table.appendChild(tbody);
  }

  get componentElement() { return this.component; }
}

// ============================================================
// 12. ROUTER
// ============================================================
const setActiveNavLink = (hash) => {
  const normalizedHash = hash === '' || hash === '#' ? '#/' : hash;
  document.querySelectorAll('nav .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === normalizedHash) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
};

const renderRoute = (hash) => {
  const normalizedHash = hash === '' || hash === '#' ? '#/' : hash;
  let component;
  switch (normalizedHash) {
    case '#/mallacurricular': component = new MallaCurricularPage().componentElement; break;
    case '#/boletacasoespecial': component = new CasoEspecialePage().componentElement; break;
    case '#/carta': component = new CartaReporte().componentElement; break;
    case '#/boletainscripcion': component = new BoletaInscripcionReporte().componentElement; break;
    case '#/': component = new EstudiantePage().componentElement; break;
    default: window.location.hash = '#/'; component = new EstudiantePage().componentElement; break;
  }
  setActiveNavLink(normalizedHash);
  TemplateEngine.renderLayoutContainer(component);
};

// ============================================================
// 13. INICIO
// ============================================================
const setTheme = (dark) => {
  document.documentElement.setAttribute('data-bs-theme', dark ? 'dark' : 'light');
};

let isPrinting = false;

window.addEventListener('load', () => {
  if (window.matchMedia) {
    const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(dark);
  }
  renderRoute(window.location.hash);
  window.addEventListener('hashchange', () => renderRoute(window.location.hash));
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => setTheme(e.matches));
  }
  
  window.addEventListener('beforeprint', () => {
    isPrinting = true;
    window._currentHash = window.location.hash;
  });
  
  window.addEventListener('afterprint', () => {
    isPrinting = false;
    if (window._currentHash === '#/boletainscripcion' || window.location.hash === '#/boletainscripcion') {
      setTimeout(() => {
        renderRoute(window.location.hash);
      }, 150);
    }
  });
  
  addEventListener('beforeprint', () => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-bs-theme', 'light');
    }
  });
  
  addEventListener('afterprint', () => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-bs-theme', 'dark');
    }
  });
});
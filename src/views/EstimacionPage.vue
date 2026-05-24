<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="success">
        <ion-title>BovWeight CR</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true" class="ion-no-padding">
      <!-- PASO 1: Setup -->
      <div v-if="step === 'setup'" class="setup-container ion-padding">
        <div class="logo-section">
          <div class="logo-icon">🐄</div>
          <h1>Estimación de Peso</h1>
          <p class="subtitle">Tome una foto lateral del animal</p>
        </div>

        <ion-list>
          <ion-item>
            <ion-select label="Raza" v-model="breed" interface="popover">
              <ion-select-option value="brahman">Brahman</ion-select-option>
              <ion-select-option value="cebu">Cebú</ion-select-option>
              <ion-select-option value="criollo">Criollo</ion-select-option>
              <ion-select-option value="default">Otra / No sé</ion-select-option>
            </ion-select>
          </ion-item>

          <ion-item>
            <ion-input label="ID del animal" type="number" v-model="ganadoId" placeholder="Ej: 1"></ion-input>
          </ion-item>

          <ion-item>
            <ion-select label="Distancia al animal" v-model="distancia" interface="popover">
              <ion-select-option value="300">3 metros</ion-select-option>
              <ion-select-option value="400">4 metros</ion-select-option>
              <ion-select-option value="500">5 metros</ion-select-option>
              <ion-select-option value="600">6 metros</ion-select-option>
            </ion-select>
          </ion-item>
        </ion-list>

        <div class="instructions">
          <h3>📋 Instrucciones</h3>
          <ol>
            <li>Colóquese a la distancia seleccionada</li>
            <li>El animal debe estar de <strong>perfil</strong></li>
            <li>Alinee al animal dentro de la guía</li>
            <li>Buena iluminación, evite contraluz</li>
          </ol>
        </div>

        <ion-button expand="block" size="large" @click="openCamera" :disabled="!ganadoId">
          📷 Abrir Cámara
        </ion-button>

        <ion-button expand="block" size="large" fill="outline" @click="fileInput.click()" :disabled="!ganadoId">
          📁 Subir Imagen
        </ion-button>
        <input type="file" ref="fileInput" accept="image/*" style="display:none" @change="onFileSelected" />
      </div>

      <!-- PASO 2: Cámara con guía -->
      <div v-if="step === 'camera'" class="camera-container">
        <video ref="videoEl" autoplay playsinline class="camera-feed"></video>

        <!-- Overlay con guía -->
        <div class="camera-overlay">
          <div class="guide-box">
            <svg viewBox="0 0 600 340" class="guide-svg">
              <path d="
                M42,155
                C40,148 38,135 42,125 C46,115 52,108 55,102
                C52,95 48,85 50,75 C53,65 60,58 68,55
                C72,48 78,42 85,44 C88,46 86,52 84,56
                C90,54 96,50 102,52 C105,54 103,58 100,60
                C108,58 118,56 125,60 C130,63 128,68 124,70
                C130,68 138,66 142,70 C146,74 140,80 135,82
                C142,82 148,86 148,92 C148,98 142,102 138,104
                C145,108 150,115 148,122 C146,128 140,130 136,130
                C138,135 140,142 138,148
                L136,155
                C150,156 168,156 185,155
                C210,154 240,153 270,152
                C300,152 330,153 355,155
                C370,156 385,158 395,160
                C405,155 412,148 418,140
                C424,132 432,126 440,124
                C448,122 455,125 458,130
                C462,126 468,120 475,118
                C482,116 488,120 490,126
                C495,122 502,118 508,120
                C514,122 516,128 514,134
                C518,132 524,130 528,134
                C532,138 528,145 522,148
                C526,152 518,155 512,156
                C508,162 502,170 498,178
                C494,185 488,190 480,192
                C475,196 468,194 462,190
                C458,192 452,196 445,198
                C438,200 430,198 425,194
                C420,198 415,205 412,215
                C410,225 410,238 412,250
                C414,260 415,270 414,278
                C413,285 410,290 405,292
                L395,292
                C392,288 390,282 390,275
                C390,265 392,255 392,248
                C390,238 386,228 382,222
                C378,225 370,228 362,228
                C355,228 350,226 345,222
                C342,228 340,238 340,248
                C340,258 342,268 342,278
                C342,285 340,290 335,292
                L325,292
                C322,288 320,280 320,272
                C320,262 322,252 322,242
                C322,232 318,222 312,218
                C300,220 280,222 260,222
                C240,222 220,220 200,218
                C195,222 190,232 188,242
                C186,252 188,262 188,272
                C188,280 186,288 182,292
                L172,292
                C168,288 166,280 168,272
                C170,262 172,252 172,242
                C172,232 168,224 162,218
                C155,220 148,224 142,228
                C136,228 130,226 125,222
                C122,228 120,238 118,248
                C116,258 118,268 120,278
                C120,285 118,290 114,292
                L104,292
                C100,288 98,280 98,272
                C98,262 100,252 102,242
                C104,230 100,218 92,210
                C84,202 76,192 70,182
                C62,172 52,165 42,155 Z
              "
                fill="none"
                stroke="rgba(45, 211, 111, 0.8)"
                stroke-width="2"
                stroke-dasharray="10,5"
                stroke-linejoin="round"
                stroke-linecap="round" />
            </svg>
          </div>

          <div class="guide-text-top">
            Alinee al animal dentro de la guía
          </div>

          <div class="guide-text-bottom">
            Vista lateral • Cuerpo completo
          </div>

          <div class="camera-buttons">
            <button class="btn-cancel" @click="closeCamera">✕</button>
            <button class="btn-capture" @click="capturePhoto">
              <div class="btn-capture-inner"></div>
            </button>
            <div style="width:50px"></div>
          </div>
        </div>

        <canvas ref="canvasEl" style="display:none"></canvas>
      </div>

      <!-- PASO 3: Procesando -->
      <div v-if="step === 'processing'" class="processing-container">
        <ion-spinner name="crescent" color="success"></ion-spinner>
        <h2>Analizando imagen...</h2>
        <p>Detectando animal y calculando peso</p>
      </div>

      <!-- PASO 4: Resultado -->
      <div v-if="step === 'result'" class="result-container ion-padding">
        <div class="result-image" v-if="debugUrl || photoUrl">
          <img :src="debugUrl || photoUrl" alt="Análisis del animal" />
        </div>

        <div class="result-card" v-if="resultado && resultado.peso_estimado_kg > 0">
          <div class="weight-display">
            <span class="weight-number">{{ resultado.peso_estimado_kg }}</span>
            <span class="weight-unit">kg</span>
          </div>
          <div class="weight-range">
            Rango: {{ resultado.rango_min_kg }} - {{ resultado.rango_max_kg }} kg
          </div>
          <div class="confidence-bar">
            <div class="confidence-fill" :style="{ width: (resultado.confianza * 100) + '%' }"></div>
          </div>
          <div class="confidence-text">
            Confianza: {{ (resultado.confianza * 100).toFixed(0) }}%
          </div>

          <div class="measurements" v-if="resultado.medidas">
            <div class="m-item">
              <span>Perímetro torácico</span>
              <strong>{{ resultado.medidas.perimetro_toracico_cm }} cm</strong>
            </div>
            <div class="m-item">
              <span>Largo del cuerpo</span>
              <strong>{{ resultado.medidas.largo_cuerpo_cm }} cm</strong>
            </div>
            <div class="m-item">
              <span>Altura</span>
              <strong>{{ resultado.medidas.altura_cm }} cm</strong>
            </div>
          </div>

          <p class="warning">⚠️ Estimación aproximada. No sustituye báscula oficial.</p>
        </div>

        <div class="error-card" v-if="error || (resultado && resultado.peso_estimado_kg === 0)">
          <div class="error-icon">⚠️</div>
          <h3>{{ error || 'No se pudo estimar el peso' }}</h3>
          <p v-if="sugerencia">{{ sugerencia }}</p>
          <p v-else>Asegúrese de que el animal esté completamente visible y de perfil</p>
        </div>

        <ion-button expand="block" size="large" @click="reset">
          🔄 Nueva Estimación
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { ref, onUnmounted } from 'vue';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton, IonList, IonItem, IonSelect,
  IonSelectOption, IonInput, IonSpinner,
} from '@ionic/vue';
import { estimarPeso, getDebugImage } from '../services/api';

const step = ref('setup');
const breed = ref('brahman');
const ganadoId = ref('');
const distancia = ref('500');
const photoUrl = ref(null);
const debugUrl = ref(null);
const resultado = ref(null);
const error = ref(null);
const sugerencia = ref(null);
const imageBlob = ref(null);

const videoEl = ref(null);
const canvasEl = ref(null);
const fileInput = ref(null);
let stream = null;

// ---- CAMARA ----
const openCamera = async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } }
    });
    step.value = 'camera';
    setTimeout(() => {
      if (videoEl.value) {
        videoEl.value.srcObject = stream;
      }
    }, 100);
  } catch (err) {
    console.error('Error accediendo a la cámara:', err);
    alert('No se pudo acceder a la cámara. Verifique los permisos.');
  }
};

const closeCamera = () => {
  if (stream) {
    stream.getTracks().forEach(t => t.stop());
    stream = null;
  }
  step.value = 'setup';
};

const capturePhoto = async () => {
  if (!videoEl.value || !canvasEl.value) return;

  const video = videoEl.value;
  const canvas = canvasEl.value;
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0);

  if (stream) {
    stream.getTracks().forEach(t => t.stop());
    stream = null;
  }

  canvas.toBlob(async (blob) => {
    photoUrl.value = URL.createObjectURL(blob);
    imageBlob.value = blob;
    step.value = 'processing';
    await processImage(blob);
  }, 'image/jpeg', 0.85);
};

// ---- SUBIR ARCHIVO ----
const onFileSelected = async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  photoUrl.value = URL.createObjectURL(file);
  imageBlob.value = file;
  step.value = 'processing';
  await processImage(file);
  event.target.value = '';
};

// ---- PROCESAR IMAGEN ----
const processImage = async (blob) => {
  error.value = null;
  sugerencia.value = null;
  resultado.value = null;
  debugUrl.value = null;
  imageBlob.value = blob;

  try {
    // 1. Estimar peso via Laravel (guarda en BD)
    const data = await estimarPeso(
      blob,
      ganadoId.value,
      breed.value
    );

    console.log('Respuesta del servidor:', data);

    if (data.estimacion && data.estimacion.peso_estimado_kg > 0) {
      resultado.value = data.estimacion;
    } else if (data.peso_estimado_kg && data.peso_estimado_kg > 0) {
      resultado.value = data;
    } else {
      error.value = 'No se pudo estimar el peso';
      sugerencia.value = 'Asegúrese de que el animal esté completamente visible y de perfil';
    }

    // 2. Obtener imagen debug con anotaciones (directo de Python)
    try {
      const dbgUrl = await getDebugImage(blob, breed.value);
      debugUrl.value = dbgUrl;
    } catch (dbgErr) {
      console.warn('No se pudo obtener imagen debug:', dbgErr);
    }

  } catch (err) {
    console.error('Error completo:', err);
    if (err.response?.data) {
      error.value = err.response.data.error || err.response.data.message || 'Error en la estimación';
      sugerencia.value = err.response.data.sugerencia || err.response.data.detalle || null;
    } else {
      error.value = 'No se pudo conectar con el servidor';
      sugerencia.value = 'Verifique que Laravel y el microservicio estén corriendo';
    }
  }

  step.value = 'result';
};

// ---- RESET ----
const reset = () => {
  step.value = 'setup';
  resultado.value = null;
  error.value = null;
  sugerencia.value = null;
  photoUrl.value = null;
  debugUrl.value = null;
  imageBlob.value = null;
};

onUnmounted(() => {
  if (stream) {
    stream.getTracks().forEach(t => t.stop());
  }
});
</script>

<style scoped>
.setup-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.logo-section {
  text-align: center;
  padding: 1rem 0;
}

.logo-icon {
  font-size: 3.5rem;
}

.logo-section h1 {
  margin: 0.3rem 0 0;
  font-size: 1.4rem;
  font-weight: 700;
}

.subtitle {
  color: var(--ion-color-medium);
  font-size: 0.9rem;
  margin: 0;
}

.instructions {
  background: var(--ion-color-light);
  border-radius: 12px;
  padding: 1rem;
}

.instructions h3 {
  margin: 0 0 0.5rem;
  font-size: 0.95rem;
}

.instructions ol {
  margin: 0;
  padding-left: 1.2rem;
  font-size: 0.85rem;
}

.instructions li {
  margin-bottom: 0.25rem;
}

.camera-container {
  position: relative;
  width: 100%;
  height: 100%;
  background: #000;
}

.camera-feed {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.camera-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  pointer-events: none;
}

.guide-box {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 85%;
  max-width: 500px;
  border: 2px dashed rgba(45, 211, 111, 0.6);
  border-radius: 12px;
  padding: 1rem;
  box-sizing: border-box;
}

.guide-svg {
  width: 100%;
  height: auto;
}

.guide-text-top {
  text-align: center;
  color: white;
  font-size: 0.9rem;
  font-weight: 600;
  text-shadow: 0 1px 4px rgba(0,0,0,0.8);
  padding: 1rem;
  padding-top: 2rem;
}

.guide-text-bottom {
  text-align: center;
  color: rgba(255,255,255,0.8);
  font-size: 0.8rem;
  text-shadow: 0 1px 4px rgba(0,0,0,0.8);
  margin-bottom: 5rem;
}

.camera-buttons {
  position: absolute;
  bottom: 2rem; left: 0; right: 0;
  display: flex;
  justify-content: space-around;
  align-items: center;
  pointer-events: auto;
}

.btn-cancel {
  width: 50px; height: 50px;
  border-radius: 50%;
  border: 2px solid white;
  background: rgba(0,0,0,0.4);
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
}

.btn-capture {
  width: 72px; height: 72px;
  border-radius: 50%;
  border: 4px solid white;
  background: transparent;
  padding: 4px;
  cursor: pointer;
}

.btn-capture-inner {
  width: 100%; height: 100%;
  border-radius: 50%;
  background: white;
}

.processing-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  gap: 1rem;
}

.result-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.result-image img {
  width: 100%;
  border-radius: 12px;
  object-fit: contain;
}

.result-card {
  background: linear-gradient(135deg, #2dd36f 0%, #1a9f4a 100%);
  border-radius: 16px;
  padding: 1.5rem;
  color: white;
  text-align: center;
}

.weight-display {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.3rem;
}

.weight-number {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1;
}

.weight-unit {
  font-size: 1.5rem;
  font-weight: 600;
  opacity: 0.9;
}

.weight-range {
  font-size: 0.95rem;
  opacity: 0.85;
  margin-top: 0.3rem;
}

.confidence-bar {
  background: rgba(255,255,255,0.25);
  height: 8px;
  border-radius: 4px;
  margin-top: 1rem;
  overflow: hidden;
}

.confidence-fill {
  height: 100%;
  background: white;
  border-radius: 4px;
  transition: width 0.5s ease;
}

.confidence-text {
  font-size: 0.85rem;
  margin-top: 0.3rem;
  opacity: 0.9;
}

.measurements {
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.m-item {
  display: flex;
  justify-content: space-between;
  background: rgba(255,255,255,0.15);
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-size: 0.85rem;
}

.warning {
  font-size: 0.75rem;
  opacity: 0.8;
  margin-top: 1rem;
  margin-bottom: 0;
}

.error-card {
  background: #fff0f0;
  border: 1px solid #ffcdd2;
  border-radius: 16px;
  padding: 1.5rem;
  text-align: center;
}

.error-icon {
  font-size: 2.5rem;
}

.error-card h3 {
  color: #c62828;
  margin: 0.5rem 0;
  font-size: 1rem;
}

.error-card p {
  color: #666;
  font-size: 0.85rem;
  margin: 0;
}
</style>
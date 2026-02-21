<template>
  <ion-page>
    <ion-header border="none">
      <ion-toolbar color="primary">
        <ion-title>Lab08: Gemini Vision โดย ณัฐนันท์</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="action-buttons">
        <input ref="fileEl" type="file" accept="image/*" hidden @change="onFileChange" />
        <ion-button expand="block" fill="outline" @click="fileEl?.click()">
          <ion-icon slot="start" :icon="imageOutline"></ion-icon>
          เลือกไฟล์ภาพ
        </ion-button>
        <ion-button expand="block" fill="outline" @click="onTakePhoto">
          <ion-icon slot="start" :icon="cameraOutline"></ion-icon>
          ถ่ายภาพ (Camera)
        </ion-button>
      </div>

      <ion-card v-if="previewUrl" class="preview-card">
        <img :src="previewUrl" />
      </ion-card>

      <ion-button expand="block" color="success" :disabled="!img || loading" @click="onAnalyze">
        <ion-spinner v-if="loading" slot="start" name="crescent"></ion-spinner>
        {{ loading ? 'กำลังวิเคราะห์...' : 'วิเคราะห์ภาพด้วย Gemini' }}
      </ion-button>

      <div v-if="result" class="result-container">
        <ion-card>
          <ion-card-header>
            <ion-card-title>ผลการวิเคราะห์</ion-card-title>
          </ion-card-header>
          
          <ion-card-content>
            <h2 class="caption">{{ result.caption }}</h2> 

            <div class="tags-wrapper">
              <ion-badge v-for="tag in result.tags" :key="tag" color="secondary" class="tag">
                #{{ tag }}
              </ion-badge> 
            </div>

            <ion-list lines="none">
              <ion-item v-for="obj in result.objects" :key="obj.name">
                <ion-label>
                  <h3>📦 {{ obj.name }}</h3>
                  <p v-if="obj.confidence">ความมั่นใจ: {{ (obj.confidence * 100).toFixed(0) }}%</p>
                </ion-label>
              </ion-item> 

              <ion-item v-if="result.safety">
                <ion-label>
                  <h3 :class="result.safety.isSensitive ? 'text-danger' : 'text-success'">
                    🛡️ {{ result.safety.isSensitive ? 'ภาพมีความเสี่ยง' : 'ภาพปกติปลอดภัย' }}
                  </h3>
                  <p v-if="result.safety.notes">{{ result.safety.notes }}</p>
                </ion-label>
              </ion-item> 
            </ion-list>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from "vue";
import {
  IonButton, IonContent, IonHeader, IonImg, IonPage, IonSpinner, IonTitle, IonToolbar,
  IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonBadge, IonList, IonItem, IonLabel, IonIcon
} from "@ionic/vue";
import { cameraOutline, imageOutline } from 'ionicons/icons';
import { PhotoService } from "../core/photo.service"; 
import { GeminiVisionService } from "../core/gemini.service"; 
import type { Base64Image, ImageAnalysisResult } from "../core/ai.interface"; 

// ... (ส่วน logic คงเดิมตามที่คุณส่งมา) ...
const fileEl = ref<HTMLInputElement | null>(null);
const img = ref<Base64Image | null>(null);
const previewUrl = ref("");
const result = ref<ImageAnalysisResult | null>(null);
const loading = ref(false);

async function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  img.value = await PhotoService.fromFile(file);
  previewUrl.value = URL.createObjectURL(file);
  result.value = null;
}

async function onTakePhoto() {
  loading.value = true;
  try {
    const b64 = await PhotoService.fromCamera();
    img.value = b64;
    previewUrl.value = `data:${b64.mimeType};base64,${b64.base64}`;
    result.value = null;
  } finally {
    loading.value = false;
  }
}

async function onAnalyze() {
  if (!img.value) return;
  loading.value = true;
  try {
    result.value = await GeminiVisionService.analyze(img.value);
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.action-buttons {
  margin-bottom: 20px;
}
.preview-card {
  margin: 0 0 20px 0;
  border-radius: 12px;
  overflow: hidden;
}
.caption {
  font-size: 1.2rem;
  font-weight: bold;
  color: var(--ion-color-dark);
  margin-bottom: 12px;
}
.tags-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 15px;
}
.tag {
  padding: 6px 12px;
  border-radius: 16px;
}
.text-danger { color: var(--ion-color-danger); }
.text-success { color: var(--ion-color-success); }
</style>
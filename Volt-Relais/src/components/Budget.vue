<script setup lang="ts">
import { computed, ref, onMounted, watch } from 'vue';
import { Minus, Plus, ArrowUpRight, CalendarDays, ShoppingBag } from '@lucide/vue';
import { generators } from '../data/generators';
import { estimate, fcfa, offerFor } from '../data/pricing';
const product = ref(1);
const buy = ref(false);
const days = ref(1);
const ready = ref(false);
const selected = computed(() => generators.find(item => item.id === product.value)!);
const rate = computed(() => offerFor(product.value));
const total = computed(() => estimate(product.value, buy.value, days.value));
const duration = computed(() => days.value === 1 ? 'jour' : 'jours');
onMounted(() => { ready.value = true; });
const api = import.meta.env.PUBLIC_API_BASE_URL?.replace(/\/$/, '');
const confirmation = ref('');
// Only model, purchase mode and duration leave the page when an API is configured.
watch([ready, product, buy, days], (_, __, cleanup) => {
  confirmation.value = '';
  if (!ready.value || !api || total.value === null) return;
  const controller = new AbortController();
  const params = new URLSearchParams({model: String(product.value),mode: buy.value?'achat':'location'});
  if(!buy.value)params.set('days', String(days.value));
  const timer = setTimeout(async () => {
    try {
      const response = await fetch(api+'/api/volt-relais/estimation?'+params, {
        headers:{Accept:'application/json'}, signal:controller.signal, cache:'no-store'
      });
      if(!response.ok) throw new Error();
      const result=await response.json();
      if(!controller.signal.aborted && (result.amount!==total.value || result.currency!=='XAF'))
        confirmation.value='Le tarif a changé. Demandez un devis à jour.';
    } catch {
      if(!controller.signal.aborted) confirmation.value='Tarif local uniquement. À vérifier avec l’équipe.';
    }
  },350);
  cleanup(()=>{clearTimeout(timer);controller.abort()});
});
function step(delta: number) {
  days.value = Math.min(365, Math.max(1, Math.floor(Number(days.value) || 0) + delta));
}
</script>

<template>
  <div class="quoteGrid" :data-ready="ready">
    <div class="pick">
      <div class="eyebrow"><i></i> Tarifs indicatifs</div>
      <h2>Quel budget <em>prévoir ?</em></h2>
      <div class="rentSwitch" role="group" aria-label="Type de projet">
        <button type="button" :aria-pressed="!buy" @click="buy=false"><CalendarDays :size="17"/>Location</button>
        <button type="button" :aria-pressed="buy" @click="buy=true"><ShoppingBag :size="17"/>Achat</button>
      </div>
      <div class="options">
        <label>Modèle
          <select v-model="product" id="estimate-model">
            <option v-for="g in generators" :key="g.id" :value="g.id">{{ g.name }}</option>
          </select>
        </label>
        <div v-if="!buy" class="counter">
          <label for="estimate-days">Nombre de jours</label>
          <div>
            <button type="button" aria-label="Un jour de moins" :disabled="days<=1" @click="step(-1)"><Minus :size="17"/></button>
            <input id="estimate-days" v-model.number="days" type="number" min="1" max="365" inputmode="numeric" required/>
            <button type="button" aria-label="Un jour de plus" :disabled="days>=365" @click="step(1)"><Plus :size="17"/></button>
          </div>
        </div>
      </div>
      <button type="button" class="text" data-book data-mode="conseil" data-product="">Je ne connais pas la puissance <ArrowUpRight :size="16"/></button>
    </div>
    <div class="receipt">
      <div class="receiptTop">
        <div><b>{{ selected.name }}</b><small>{{ selected.category }} · {{ rate.fleet }} unités dans le parc fictif</small></div>
        <img :src="selected.image" :alt="selected.name" loading="lazy" :class="{cut:product<=2}" />
      </div>
      <div aria-live="polite" aria-atomic="true">
        <template v-if="total !== null">
          <small>{{ buy ? 'Achat d’une unité' : fcfa(rate.daily)+' × '+days+' '+duration }}</small>
          <strong id="estimate-total">{{ fcfa(total) }}</strong>
        </template>
        <p v-else>Indiquez une durée de 1 à 365 jours entiers.</p>
      </div>
      <small>Simulation hors livraison, installation et carburant. Prix et disponibilité à confirmer.</small>
      <small v-if="confirmation" role="status">{{ confirmation }}</small>
      <button type="button" class="btn" data-book :data-mode="buy?'achat':'location'" :data-product="product"
        :data-days="buy?undefined:days" :disabled="total===null">
        {{ buy ? 'Demander une offre' : 'Demander la réservation' }} <ArrowUpRight :size="19"/>
      </button>
    </div>
  </div>
</template>

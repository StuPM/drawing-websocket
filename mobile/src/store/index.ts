import { reactive, computed } from 'vue'

const state = reactive({
  coralOrLadbrokes: false,
  eventsOrMarkets: false,

  coralEvents: [],
  ladbrokesEvents: [],
  currentMarkets: []
})



export {state}
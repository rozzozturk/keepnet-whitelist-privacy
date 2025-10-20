const translations = {
  en: {
    statusTitle: "Ready to Configure",
    statusDesc: "Office 365 whitelist configuration for Keepnet security platform",
    criticalTitle: "Critical Configuration",
    ipLabel: "IP Addresses:",
    domainLabel: "Domain Format:",
    progressLabel: "Configuration Progress",
    guideTitle: "Configuration Steps",
    step1Title: "Third-party Phishing Simulations",
    step1Desc: "Security & Compliance Center",
    step2Title: "Connection Filter Policy",
    step2Desc: "Threat Policies",
    step3Title: "Safe Links Configuration",
    step3Desc: "Threat Policies",
    step4Title: "Spam Filter Bypass",
    step4Desc: "Exchange Mail Flow",
    step5Title: "ATP Safe Links Bypass",
    step5Desc: "Exchange Mail Flow",
    step6Title: "ATP Safe Attachments Bypass",
    step6Desc: "Exchange Mail Flow",
    startBtnText: "Start Configuration",
    downloadBtnText: "Export Report",
    infoText: "Screenshots captured automatically at each step",
  },
  tr: {
    statusTitle: "Yapılandırmaya Hazır",
    statusDesc: "Keepnet güvenlik platformu için Office 365 whitelist yapılandırması",
    criticalTitle: "Kritik Yapılandırma",
    ipLabel: "IP Adresleri:",
    domainLabel: "Domain Formatı:",
    progressLabel: "Yapılandırma İlerlemesi",
    guideTitle: "Yapılandırma Adımları",
    step1Title: "Üçüncü Taraf Phishing Simülasyonları",
    step1Desc: "Güvenlik ve Uyumluluk Merkezi",
    step2Title: "Bağlantı Filtresi Politikası",
    step2Desc: "Tehdit Politikaları",
    step3Title: "Güvenli Bağlantılar Yapılandırması",
    step3Desc: "Tehdit Politikaları",
    step4Title: "Spam Filtresi Atlama",
    step4Desc: "Exchange Mail Flow",
    step5Title: "ATP Güvenli Bağlantılar Atlama",
    step5Desc: "Exchange Mail Flow",
    step6Title: "ATP Güvenli Ekler Atlama",
    step6Desc: "Exchange Mail Flow",
    startBtnText: "Yapılandırmayı Başlat",
    downloadBtnText: "Raporu Dışa Aktar",
    infoText: "Her adımda otomatik olarak ekran görüntüsü alınır",
  },
}

let currentLang = "en"
let currentProgress = 0
const chrome = window.chrome

// Initialize
document.addEventListener("DOMContentLoaded", async () => {
  const result = await chrome.storage.local.get(["language", "progress", "completedSteps"])
  currentLang = result.language || "en"
  currentProgress = result.progress || 0

  updateLanguage()
  updateProgress(currentProgress)

  if (result.completedSteps) {
    result.completedSteps.forEach((step) => {
      markStepCompleted(step)
    })
  }
})

// Language toggle
document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "tr" : "en"
  chrome.storage.local.set({ language: currentLang })
  updateLanguage()
})

function updateLanguage() {
  const t = translations[currentLang]
  document.getElementById("langText").textContent = currentLang.toUpperCase()
  document.getElementById("statusTitle").textContent = t.statusTitle
  document.getElementById("statusDesc").textContent = t.statusDesc
  document.getElementById("criticalTitle").textContent = t.criticalTitle
  document.getElementById("ipLabel").textContent = t.ipLabel
  document.getElementById("domainLabel").textContent = t.domainLabel
  document.getElementById("progressLabel").textContent = t.progressLabel
  document.getElementById("guideTitle").textContent = t.guideTitle
  document.getElementById("step1Title").textContent = t.step1Title
  document.getElementById("step1Desc").textContent = t.step1Desc
  document.getElementById("step2Title").textContent = t.step2Title
  document.getElementById("step2Desc").textContent = t.step2Desc
  document.getElementById("step3Title").textContent = t.step3Title
  document.getElementById("step3Desc").textContent = t.step3Desc
  document.getElementById("step4Title").textContent = t.step4Title
  document.getElementById("step4Desc").textContent = t.step4Desc
  document.getElementById("step5Title").textContent = t.step5Title
  document.getElementById("step5Desc").textContent = t.step5Desc
  document.getElementById("step6Title").textContent = t.step6Title
  document.getElementById("step6Desc").textContent = t.step6Desc
  document.getElementById("startBtnText").textContent = t.startBtnText
  document.getElementById("downloadBtnText").textContent = t.downloadBtnText
  document.getElementById("infoText").textContent = t.infoText
}

function updateProgress(progress) {
  currentProgress = progress
  const percentage = (progress / 6) * 100
  document.getElementById("progressFill").style.width = `${percentage}%`
  document.getElementById("progressText").textContent = `${progress}/6`
  chrome.storage.local.set({ progress })
}

function markStepCompleted(stepNumber) {
  const items = document.querySelectorAll(".guide-item")
  if (items[stepNumber - 1]) {
    items[stepNumber - 1].classList.add("completed")
  }
}

// Start guide button
document.getElementById("startGuide").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })

  chrome.tabs.sendMessage(tab.id, {
    action: "startGuide",
    language: currentLang,
  })

  window.close()
})

// Download report button
document.getElementById("downloadReport").addEventListener("click", async () => {
  const result = await chrome.storage.local.get(["screenshots"])

  if (!result.screenshots || result.screenshots.length === 0) {
    alert(
      currentLang === "en"
        ? "No screenshots available. Please complete the configuration first."
        : "Ekran görüntüsü bulunamadı. Lütfen önce yapılandırmayı tamamlayın.",
    )
    return
  }

  chrome.runtime.sendMessage({
    action: "generateReport",
    language: currentLang,
  })
})

// Listen for progress updates
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "updateProgress") {
    updateProgress(message.progress)
    markStepCompleted(message.step)
  }
})

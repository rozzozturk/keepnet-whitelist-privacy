// Keepnet IP addresses to whitelist
const KEEPNET_IPS = ["149.72.161.59", "149.72.42.201", "149.72.154.87"]

// Guide steps data
const guideSteps = {
  en: [
    {
      id: 1,
      title: "Third-party Phishing Simulations",
      url: "https://security.microsoft.com/securitysettings/advanceddelivery",
      category: "Security & Compliance Center",
      steps: [
        "Navigate to Microsoft Security & Compliance Center",
        "Go to Policies & rules → Threat policies → Advanced delivery",
        'Click the "Phishing simulations" tab and select "Edit"',
        "Add Sending IPs: 149.72.161.59, 149.72.42.201, 149.72.154.87",
        "Add Domains (MAIL FROM addresses) from Keepnet platform",
        "Add Simulation URLs with wildcard: *.keepnetlabs.com/*",
        'Click "Save" to apply changes',
      ],
      critical: [
        "IP addresses must be exact",
        "Use wildcard format for domains",
        "Verify all three sections are filled",
      ],
    },
    {
      id: 2,
      title: "Connection Filter Policy",
      url: "https://security.microsoft.com/antispam",
      category: "Threat Policies",
      steps: [
        "Navigate to Policies and rules → Threat policies → Anti-Spam",
        'Click "Connection Filter Policy (Default)"',
        'Select "Edit connection filter"',
        "Add IP addresses to safe list: 149.72.161.59, 149.72.42.201, 149.72.154.87",
        'Enable "Turn on safe list" option',
        'Click "Save" to apply configuration',
      ],
      critical: ["All three IPs must be added", "Safe list must be enabled"],
    },
    {
      id: 3,
      title: "Safe Links Configuration",
      url: "https://security.microsoft.com/safelinksv2",
      category: "Threat Policies",
      steps: [
        "Navigate to Threat Policies → Safe Links",
        'Click "Create" to add new policy',
        "Enter policy name: Keepnet Whitelist",
        "Select your organization domain in scope",
        'DESELECT "Track user clicks" option',
        'DESELECT "Office 365 Apps" option',
        'Add to "Do not rewrite the following URLs": *.keepnetlabs.com/*',
        'Click "Submit" to save policy',
      ],
      critical: [
        "Track user clicks MUST be disabled",
        "Use wildcard format: *.domain.com/*",
        "Apply to all organization users",
      ],
    },
    {
      id: 4,
      title: "Spam Filter Bypass Rule",
      url: "https://admin.exchange.microsoft.com/#/transportrules",
      category: "Exchange Mail Flow",
      steps: [
        "Navigate to Exchange Admin Center → Mail flow → Rules",
        'Click "+ Add a rule" → Select "Bypass spam filtering"',
        "Rule name: Keepnet Spam Bypass",
        'Condition: "The sender" → "IP address is in any of these ranges"',
        "Add IPs: 149.72.161.59, 149.72.42.201, 149.72.154.87",
        'Action: "Set the spam confidence level (SCL)" → Select "-1"',
        'Add header: "X-MS-Exchange-Organization-BypassClutter" = "true"',
        'Click "Save" and ensure rule is enabled',
      ],
      critical: ["SCL must be set to -1", "Header value must be exactly 'true'", "Rule must be enabled"],
    },
    {
      id: 5,
      title: "ATP Safe Links Bypass",
      url: "https://admin.exchange.microsoft.com/#/transportrules",
      category: "Exchange Mail Flow",
      steps: [
        "Navigate to Exchange Admin Center → Mail flow → Rules",
        'Click "+ Add a rule" → "Create a new rule"',
        "Rule name: Keepnet ATP Link Bypass",
        'Condition: "The sender" → "IP address is in any of these ranges"',
        "Add IPs: 149.72.161.59, 149.72.42.201, 149.72.154.87",
        'Action: "Set a message header"',
        'Header: "X-MS-Exchange-Organization-SkipSafeLinksProcessing"',
        'Value: "1"',
        'Click "Save" and verify rule is enabled',
      ],
      critical: ["Header name must be exact", "Value must be '1' (string)", "Verify rule priority"],
    },
    {
      id: 6,
      title: "ATP Safe Attachments Bypass",
      url: "https://admin.exchange.microsoft.com/#/transportrules",
      category: "Exchange Mail Flow",
      steps: [
        "Navigate to Exchange Admin Center → Mail flow → Rules",
        'Click "+ Add a rule" → "Create a new rule"',
        "Rule name: Keepnet ATP Attachment Bypass",
        'Condition: "The sender" → "IP address is in any of these ranges"',
        "Add IPs: 149.72.161.59, 149.72.42.201, 149.72.154.87",
        'Action: "Set a message header"',
        'Header: "X-MS-Exchange-Organization-SkipSafeAttachmentProcessing"',
        'Value: "1"',
        'Click "Save" and verify rule is enabled',
      ],
      critical: ["Header name must be exact", "Value must be '1' (string)", "Test with sample attachment"],
    },
  ],
  tr: [
    {
      id: 1,
      title: "Üçüncü Taraf Phishing Simülasyonları",
      url: "https://security.microsoft.com/securitysettings/advanceddelivery",
      category: "Güvenlik ve Uyumluluk Merkezi",
      steps: [
        "Microsoft Security & Compliance Center'a gidin",
        "Politikalar ve kurallar → Tehdit politikaları → Gelişmiş teslimat'a gidin",
        '"Phishing simülasyonları" sekmesine tıklayın ve "Düzenle"yi seçin',
        "Gönderen IP'leri ekleyin: 149.72.161.59, 149.72.42.201, 149.72.154.87",
        "Keepnet platformundan Domainleri (MAIL FROM adresleri) ekleyin",
        "Simülasyon URL'lerini wildcard ile ekleyin: *.keepnetlabs.com/*",
        '"Kaydet"e tıklayarak değişiklikleri uygulayın',
      ],
      critical: [
        "IP adresleri tam olmalı",
        "Domainler için wildcard formatı kullanın",
        "Üç bölümün de dolu olduğunu doğrulayın",
      ],
    },
    {
      id: 2,
      title: "Bağlantı Filtresi Politikası",
      url: "https://security.microsoft.com/antispam",
      category: "Tehdit Politikaları",
      steps: [
        "Politikalar ve kurallar → Tehdit politikaları → Anti-Spam'e gidin",
        '"Bağlantı Filtresi Politikası (Varsayılan)"na tıklayın',
        '"Bağlantı filtresini düzenle"yi seçin',
        "Güvenli listeye IP adreslerini ekleyin: 149.72.161.59, 149.72.42.201, 149.72.154.87",
        '"Güvenli liste aç" seçeneğini etkinleştirin',
        '"Kaydet"e tıklayarak yapılandırmayı uygulayın',
      ],
      critical: ["Üç IP de eklenmeli", "Güvenli liste etkinleştirilmeli"],
    },
    {
      id: 3,
      title: "Güvenli Bağlantılar Yapılandırması",
      url: "https://security.microsoft.com/safelinksv2",
      category: "Tehdit Politikaları",
      steps: [
        "Tehdit Politikaları → Güvenli Bağlantılar'a gidin",
        'Yeni politika eklemek için "Oluştur"a tıklayın',
        "Politika adı girin: Keepnet Whitelist",
        "Kapsamda organizasyon domaininizi seçin",
        '"Kullanıcı tıklamalarını izle" seçeneğini KALDIR',
        '"Office 365 Uygulamaları" seçeneğini KALDIR',
        '"Aşağıdaki URL\'leri yeniden yazma"ya ekleyin: *.keepnetlabs.com/*',
        'Politikayı kaydetmek için "Gönder"e tıklayın',
      ],
      critical: [
        "Kullanıcı tıklamaları izleme KAPALI olmalı",
        "Wildcard formatı kullanın: *.domain.com/*",
        "Tüm organizasyon kullanıcılarına uygulayın",
      ],
    },
    {
      id: 4,
      title: "Spam Filtresi Atlama Kuralı",
      url: "https://admin.exchange.microsoft.com/#/transportrules",
      category: "Exchange Mail Flow",
      steps: [
        "Exchange Admin Center → Mail flow → Rules'a gidin",
        '"+ Kural ekle" → "Spam filtrelemeyi atla"yı seçin',
        "Kural adı: Keepnet Spam Bypass",
        'Koşul: "Gönderen" → "IP adresi bu aralıklardan biri"',
        "IP'leri ekleyin: 149.72.161.59, 149.72.42.201, 149.72.154.87",
        'Eylem: "Spam güven düzeyini (SCL) ayarla" → "-1" seçin',
        'Başlık ekleyin: "X-MS-Exchange-Organization-BypassClutter" = "true"',
        '"Kaydet"e tıklayın ve kuralın etkin olduğundan emin olun',
      ],
      critical: ["SCL -1 olarak ayarlanmalı", "Başlık değeri tam olarak 'true' olmalı", "Kural etkin olmalı"],
    },
    {
      id: 5,
      title: "ATP Güvenli Bağlantılar Atlama",
      url: "https://admin.exchange.microsoft.com/#/transportrules",
      category: "Exchange Mail Flow",
      steps: [
        "Exchange Admin Center → Mail flow → Rules'a gidin",
        '"+ Kural ekle" → "Yeni kural oluştur"',
        "Kural adı: Keepnet ATP Link Bypass",
        'Koşul: "Gönderen" → "IP adresi bu aralıklardan biri"',
        "IP'leri ekleyin: 149.72.161.59, 149.72.42.201, 149.72.154.87",
        'Eylem: "Mesaj başlığı ayarla"',
        'Başlık: "X-MS-Exchange-Organization-SkipSafeLinksProcessing"',
        'Değer: "1"',
        '"Kaydet"e tıklayın ve kuralın etkin olduğunu doğrulayın',
      ],
      critical: ["Başlık adı tam olmalı", "Değer '1' (string) olmalı", "Kural önceliğini doğrulayın"],
    },
    {
      id: 6,
      title: "ATP Güvenli Ekler Atlama",
      url: "https://admin.exchange.microsoft.com/#/transportrules",
      category: "Exchange Mail Flow",
      steps: [
        "Exchange Admin Center → Mail flow → Rules'a gidin",
        '"+ Kural ekle" → "Yeni kural oluştur"',
        "Kural adı: Keepnet ATP Attachment Bypass",
        'Koşul: "Gönderen" → "IP adresi bu aralıklardan biri"',
        "IP'leri ekleyin: 149.72.161.59, 149.72.42.201, 149.72.154.87",
        'Eylem: "Mesaj başlığı ayarla"',
        'Başlık: "X-MS-Exchange-Organization-SkipSafeAttachmentProcessing"',
        'Değer: "1"',
        '"Kaydet"e tıklayın ve kuralın etkin olduğunu doğrulayın',
      ],
      critical: ["Başlık adı tam olmalı", "Değer '1' (string) olmalı", "Örnek ek ile test edin"],
    },
  ],
}

let currentStep = 0
let currentLanguage = "en"
let overlayVisible = false
let highlightCleanup = null
let mutationObserver = null

// Declare chrome variable
const chrome = window.chrome

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "startGuide") {
    currentLanguage = message.language
    currentStep = 0
    chrome.storage.local.set({ guideActive: true, language: currentLanguage, currentStep })
    showGuideOverlay()
  }
})

function showGuideOverlay() {
  if (overlayVisible) return

  const steps = guideSteps[currentLanguage]
  const step = steps[currentStep]

  // Create overlay
  const overlay = document.createElement("div")
  overlay.id = "keepnet-guide-overlay"
  overlay.innerHTML = `
    <div class="keepnet-guide-panel">
      <div class="keepnet-guide-header">
        <div class="keepnet-guide-title">
          <span class="keepnet-step-badge">Step ${currentStep + 1}/6</span>
          <h3>${step.title}</h3>
          <span class="keepnet-category-badge">${step.category}</span>
        </div>
        <button class="keepnet-close-btn" id="keepnetCloseGuide">×</button>
      </div>
      <div class="keepnet-guide-content">
        <div class="keepnet-steps-list">
          ${step.steps
            .map(
              (s, i) => `
            <div class="keepnet-step-item">
              <div class="keepnet-step-number">${i + 1}</div>
              <div class="keepnet-step-text">${s}</div>
            </div>
          `,
            )
            .join("")}
        </div>
        ${
          step.critical
            ? `
          <div class="keepnet-critical-info">
            <div class="keepnet-critical-header">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <strong>${currentLanguage === "en" ? "Critical Points" : "Kritik Noktalar"}</strong>
            </div>
            <ul>
              ${step.critical.map((point) => `<li>${point}</li>`).join("")}
            </ul>
          </div>
        `
            : ""
        }
        <div class="keepnet-ip-info">
          <strong>Keepnet IP Addresses:</strong>
          <div class="keepnet-ip-list">
            ${KEEPNET_IPS.map((ip) => `<code>${ip}</code>`).join("")}
          </div>
        </div>
      </div>
      <div class="keepnet-guide-footer">
        <button class="keepnet-btn keepnet-btn-secondary" id="keepnetPrevStep" ${currentStep === 0 ? "disabled" : ""}>
          ${currentLanguage === "en" ? "Previous" : "Önceki"}
        </button>
        <button class="keepnet-btn keepnet-btn-primary" id="keepnetCaptureScreenshot">
          ${currentLanguage === "en" ? "Capture Screenshot" : "Ekran Görüntüsü Al"}
        </button>
        <button class="keepnet-btn keepnet-btn-primary" id="keepnetNextStep">
          ${
            currentStep === steps.length - 1
              ? currentLanguage === "en"
                ? "Finish"
                : "Bitir"
              : currentLanguage === "en"
                ? "Next"
                : "Sonraki"
          }
        </button>
      </div>
    </div>
  `

  document.body.appendChild(overlay)
  overlayVisible = true

  // Add event listeners
  document.getElementById("keepnetCloseGuide").addEventListener("click", stopGuide)
  document.getElementById("keepnetPrevStep").addEventListener("click", previousStep)
  document.getElementById("keepnetNextStep").addEventListener("click", nextStep)
  document.getElementById("keepnetCaptureScreenshot").addEventListener("click", captureScreenshot)

  // Apply highlight for current step
  applyStepHighlight()
}

function hideGuideOverlay() {
  const overlay = document.getElementById("keepnet-guide-overlay")
  if (overlay) {
    overlay.remove()
    overlayVisible = false
  }
}

function stopGuide() {
  chrome.storage.local.set({ guideActive: false })
  hideGuideOverlay()
}

function previousStep() {
  if (currentStep > 0) {
    currentStep--
    chrome.storage.local.set({ guideActive: true, language: currentLanguage, currentStep })
    hideGuideOverlay()
    showGuideOverlay()
  }
}

function nextStep() {
  const steps = guideSteps[currentLanguage]

  if (currentStep < steps.length - 1) {
    currentStep++

    // Update progress
    chrome.runtime.sendMessage({
      action: "updateProgress",
      progress: currentStep,
      step: currentStep,
    })

    chrome.storage.local.set({ guideActive: true, language: currentLanguage, currentStep })

    hideGuideOverlay()

    // Navigate to next step URL if different
    const nextStepUrl = steps[currentStep].url
    if (!window.location.href.includes(nextStepUrl.split("#")[0])) {
      window.location.href = nextStepUrl
    } else {
      showGuideOverlay()
    }
  } else {
    // Finish guide
    chrome.runtime.sendMessage({
      action: "updateProgress",
      progress: 6,
      step: 6,
    })

    chrome.storage.local.set({ guideActive: false })

    hideGuideOverlay()

    alert(
      currentLanguage === "en"
        ? "Guide completed! You can now download the report from the extension popup."
        : "Rehber tamamlandı! Artık eklenti popup'ından raporu indirebilirsiniz.",
    )
  }
}

function captureScreenshot() {
  chrome.runtime.sendMessage({
    action: "captureScreenshot",
    step: currentStep + 1,
    title: guideSteps[currentLanguage][currentStep].title,
  })

  // Show feedback
  const btn = document.getElementById("keepnetCaptureScreenshot")
  const originalText = btn.textContent
  btn.textContent = currentLanguage === "en" ? "✓ Captured!" : "✓ Alındı!"
  btn.disabled = true

  setTimeout(() => {
    btn.textContent = originalText
    btn.disabled = false
  }, 2000)
}

// Check if we should show overlay on page load
window.addEventListener("load", () => {
  chrome.storage.local.get(["guideActive", "language", "currentStep"], (result) => {
    if (result.guideActive) {
      if (result.language) currentLanguage = result.language
      if (typeof result.currentStep === "number") currentStep = result.currentStep
      showGuideOverlay()
    }
  })
})

// Highlight logic
function applyStepHighlight() {
  clearStepHighlight()

  const step = guideSteps[currentLanguage][currentStep]
  if (!step) return

  // Heuristic selectors per step
  const selectors = getSelectorsForStep(step)
  const matches = queryCandidates(selectors)

  if (matches.length === 0) return

  matches.forEach((el) => {
    try {
      el.classList.add("keepnet-highlight-ring", "keepnet-pulse")
    } catch (_) {}
  })

  highlightCleanup = () => {
    matches.forEach((el) => {
      try {
        el.classList.remove("keepnet-highlight-ring", "keepnet-pulse")
      } catch (_) {}
    })
  }

  ensureMutationObserver(selectors)
}

function clearStepHighlight() {
  if (highlightCleanup) {
    highlightCleanup()
    highlightCleanup = null
  }
}

function ensureMutationObserver(selectors) {
  if (mutationObserver) {
    mutationObserver.disconnect()
    mutationObserver = null
  }
  mutationObserver = new MutationObserver(debounce(() => {
    // Re-apply highlight when DOM changes
    applyStepHighlight()
  }, 400))
  mutationObserver.observe(document.body, { subtree: true, childList: true, attributes: false })
}

function getSelectorsForStep(step) {
  const url = (step.url || "").toLowerCase()
  // Basic mappings per feature area. Can be extended with more precise selectors.
  if (url.includes("advanceddelivery")) {
    return [
      'a[role="tab"]:contains("Phishing")',
      'button:contains("Edit")',
      'input[type="text"]',
      '[data-automationid*="Phishing"], [data-automationid*="Advanced"]'
    ]
  }
  if (url.includes("antispam")) {
    return [
      'button:contains("Connection Filter")',
      'button:contains("Edit")',
      'input[type="text"], input[type="search"]'
    ]
  }
  if (url.includes("safelinksv2")) {
    return [
      'button:contains("Create")',
      'input[type="text"], textarea',
      'div[role="dialog"]'
    ]
  }
  if (url.includes("transportrules")) {
    return [
      'button:contains("Add a rule"), button:contains("Yeni kural")',
      'input[type="text"], textarea',
      '[role="dialog"], [data-automationid]'
    ]
  }
  return ['input', 'button', 'a']
}

// Utility: query elements for multiple simple selectors, with :contains imitation
function queryCandidates(selectors) {
  const results = []
  selectors.forEach((sel) => {
    if (sel.includes(":contains")) {
      const [base, textRaw] = sel.split(":contains")
      const text = textRaw.replace(/[()]/g, "").replace(/^["']|["']$/g, "")
      const nodes = document.querySelectorAll(base || "*")
      nodes.forEach((n) => {
        if (n.textContent && n.textContent.toLowerCase().includes(text.toLowerCase())) {
          results.push(n)
        }
      })
    } else {
      document.querySelectorAll(sel).forEach((n) => results.push(n))
    }
  })
  // Dedup
  return Array.from(new Set(results)).slice(0, 20)
}

// Debounce helper
function debounce(fn, wait) {
  let t
  return function(...args) {
    clearTimeout(t)
    t = setTimeout(() => fn.apply(this, args), wait)
  }
}

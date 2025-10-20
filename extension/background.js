// Service worker for background tasks
let screenshots = [];

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'captureScreenshot') {
    captureScreenshot(message.step, message.title);
  } else if (message.action === 'generateReport') {
    generateReport(message.language);
  } else if (message.action === 'updateProgress') {
    // Update progress in storage
    chrome.storage.local.get(['completedSteps'], (result) => {
      const completedSteps = result.completedSteps || [];
      if (!completedSteps.includes(message.step)) {
        completedSteps.push(message.step);
        chrome.storage.local.set({ 
          progress: message.progress,
          completedSteps: completedSteps
        });
      }
    });
  }
});

async function captureScreenshot(step, title) {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    const dataUrl = await chrome.tabs.captureVisibleTab(tab.windowId, {
      format: 'png'
    });
    
    const screenshot = {
      step: step,
      title: title,
      dataUrl: dataUrl,
      timestamp: new Date().toISOString(),
      url: tab.url
    };
    
    // Store screenshot
    chrome.storage.local.get(['screenshots'], (result) => {
      const screenshots = result.screenshots || [];
      screenshots.push(screenshot);
      chrome.storage.local.set({ screenshots: screenshots });
    });
    
    console.log('Screenshot captured for step:', step);
  } catch (error) {
    console.error('Error capturing screenshot:', error);
  }
}

async function generateReport(language) {
  try {
    const result = await chrome.storage.local.get(['screenshots', 'progress']);
    const screenshots = result.screenshots || [];
    const progress = result.progress || 0;
    
    if (screenshots.length === 0) {
      console.log('No screenshots to generate report');
      return;
    }
    
    // Create HTML report
    const reportHtml = `
<!DOCTYPE html>
<html lang="${language}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Keepnet Whitelist Configuration Report</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #f5f5f5;
      padding: 40px 20px;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      overflow: hidden;
    }
    .header {
      background: #2563eb;
      color: white;
      padding: 40px;
      text-align: center;
    }
    .header h1 {
      font-size: 32px;
      margin-bottom: 8px;
    }
    .header p {
      font-size: 16px;
      opacity: 0.9;
    }
    .summary {
      padding: 40px;
      border-bottom: 1px solid #e5e5e5;
    }
    .summary h2 {
      font-size: 24px;
      margin-bottom: 16px;
    }
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-top: 24px;
    }
    .summary-card {
      padding: 20px;
      background: #f9fafb;
      border-radius: 8px;
      border: 1px solid #e5e5e5;
    }
    .summary-card h3 {
      font-size: 14px;
      color: #737373;
      margin-bottom: 8px;
    }
    .summary-card p {
      font-size: 24px;
      font-weight: 600;
      color: #0a0a0a;
    }
    .screenshots {
      padding: 40px;
    }
    .screenshots h2 {
      font-size: 24px;
      margin-bottom: 24px;
    }
    .screenshot-item {
      margin-bottom: 40px;
      page-break-inside: avoid;
    }
    .screenshot-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
    }
    .screenshot-badge {
      padding: 6px 12px;
      background: #2563eb;
      color: white;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
    }
    .screenshot-title {
      font-size: 18px;
      font-weight: 600;
    }
    .screenshot-meta {
      font-size: 14px;
      color: #737373;
      margin-bottom: 12px;
    }
    .screenshot-image {
      width: 100%;
      border: 1px solid #e5e5e5;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .footer {
      padding: 40px;
      background: #f9fafb;
      text-align: center;
      color: #737373;
      font-size: 14px;
    }
    @media print {
      body { padding: 0; background: white; }
      .container { box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>${language === 'en' ? 'Keepnet Whitelist Configuration Report' : 'Keepnet Beyaz Liste Yapılandırma Raporu'}</h1>
      <p>${language === 'en' ? 'Office 365 Configuration Documentation' : 'Office 365 Yapılandırma Dokümantasyonu'}</p>
    </div>
    
    <div class="summary">
      <h2>${language === 'en' ? 'Configuration Summary' : 'Yapılandırma Özeti'}</h2>
      <div class="summary-grid">
        <div class="summary-card">
          <h3>${language === 'en' ? 'Completed Steps' : 'Tamamlanan Adımlar'}</h3>
          <p>${progress}/7</p>
        </div>
        <div class="summary-card">
          <h3>${language === 'en' ? 'Screenshots Captured' : 'Alınan Ekran Görüntüleri'}</h3>
          <p>${screenshots.length}</p>
        </div>
        <div class="summary-card">
          <h3>${language === 'en' ? 'Date' : 'Tarih'}</h3>
          <p>${new Date().toLocaleDateString(language === 'en' ? 'en-US' : 'tr-TR')}</p>
        </div>
        <div class="summary-card">
          <h3>${language === 'en' ? 'Status' : 'Durum'}</h3>
          <p>${progress === 7 ? (language === 'en' ? 'Complete' : 'Tamamlandı') : (language === 'en' ? 'In Progress' : 'Devam Ediyor')}</p>
        </div>
      </div>
    </div>
    
    <div class="screenshots">
      <h2>${language === 'en' ? 'Configuration Steps' : 'Yapılandırma Adımları'}</h2>
      ${screenshots.map(screenshot => `
        <div class="screenshot-item">
          <div class="screenshot-header">
            <span class="screenshot-badge">${language === 'en' ? 'Step' : 'Adım'} ${screenshot.step}</span>
            <span class="screenshot-title">${screenshot.title}</span>
          </div>
          <div class="screenshot-meta">
            ${language === 'en' ? 'Captured at' : 'Alındığı zaman'}: ${new Date(screenshot.timestamp).toLocaleString(language === 'en' ? 'en-US' : 'tr-TR')}
          </div>
          <img src="${screenshot.dataUrl}" alt="${screenshot.title}" class="screenshot-image">
        </div>
      `).join('')}
    </div>
    
    <div class="footer">
      <p>${language === 'en' 
        ? 'Generated by Keepnet Whitelist Assistant' 
        : 'Keepnet Beyaz Liste Asistanı tarafından oluşturuldu'}</p>
      <p>${language === 'en' 
        ? 'This report documents the Office 365 whitelist configuration for Keepnet phishing simulations.' 
        : 'Bu rapor, Keepnet phishing simülasyonları için Office 365 beyaz liste yapılandırmasını belgeler.'}</p>
    </div>
  </div>
</body>
</html>
    `;
    
    // Create blob and download
    const blob = new Blob([reportHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `keepnet-whitelist-report-${timestamp}.html`;
    
    await chrome.downloads.download({
      url: url,
      filename: filename,
      saveAs: true
    });
    
    console.log('Report generated successfully');
  } catch (error) {
    console.error('Error generating report:', error);
  }
}

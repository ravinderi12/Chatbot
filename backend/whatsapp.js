const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const sqlite3 = require('sqlite3').verbose();

class WhatsAppBot {
  constructor() {
    this.client = new Client({
      puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      }
    });
    this.db = new sqlite3.Database('./health_chatbot.db');
    this.setupEventHandlers();
  }

  setupEventHandlers() {
    this.client.on('qr', (qr) => {
      console.log('WhatsApp QR Code:');
      qrcode.generate(qr, { small: true });
      console.log('Scan the QR code above with WhatsApp to connect');
    });

    this.client.on('ready', () => {
      console.log('WhatsApp Client is ready!');
    });

    this.client.on('message', async (message) => {
      await this.handleMessage(message);
    });
  }

  async handleMessage(message) {
    const userPhone = message.from;
    const messageText = message.body;
    
    // Skip group messages and status updates
    if (message.from.includes('@g.us') || message.from.includes('status@broadcast')) {
      return;
    }

    console.log(`Received message from ${userPhone}: ${messageText}`);

    // Check if user wants to restart chat
    if (messageText.trim() === '0') {
      await this.resetUser(userPhone);
      await this.sendLanguageOptions(message);
      return;
    }

    // Check if user is selecting language
    if (['1', '2', '3'].includes(messageText.trim()) && !await this.getUserLanguage(userPhone)) {
      const language = await this.setUserLanguage(userPhone, messageText.trim());
      if (language) {
        const confirmMsg = this.getLanguageConfirmation(language);
        await message.reply(confirmMsg);
        return;
      }
    }

    // Check if user is selecting health topic
    const userLanguage = await this.getUserLanguage(userPhone);
    if (userLanguage && ['1', '2', '3', '4', '5', '6'].includes(messageText.trim())) {
      const response = this.getHealthTopicResponse(messageText.trim(), userLanguage);
      await message.reply(response.text);
      return;
    }

    // Check if user needs language selection (moved above)
    
    if (!userLanguage) {
      await this.sendLanguageOptions(message);
      return;
    }

    // Process health query
    const response = this.processHealthQuery(messageText, userLanguage);
    
    // Store in database
    this.storeQuery(userPhone, messageText, response.text, response.accuracy);
    
    // Send response
    await message.reply(response.text);
  }

  async getUserLanguage(phone) {
    return new Promise((resolve) => {
      this.db.get('SELECT language FROM users WHERE phone = ?', [phone], (err, row) => {
        resolve(row ? row.language : null);
      });
    });
  }

  async sendLanguageOptions(message) {
    const languageMenu = `🙏 Welcome to Health Chatbot!

Please select your language:

1️⃣ ଓଡ଼ିଆ (Odia)
2️⃣ हिंदी (Hindi) 
3️⃣ English

Reply with 1, 2, or 3`;
    
    await message.reply(languageMenu);
  }

  async setUserLanguage(phone, languageChoice) {
    const languages = { '1': 'Odia', '2': 'Hindi', '3': 'English' };
    const language = languages[languageChoice];
    
    if (language) {
      this.db.run(
        'INSERT OR REPLACE INTO users (phone, language, last_active, queries, name, location) VALUES (?, ?, datetime("now"), 0, "New User", "Odisha")',
        [phone, language]
      );
      return language;
    }
    return null;
    return new Promise((resolve, reject) => {
      const languages = { '1': 'Odia', '2': 'Hindi', '3': 'English' };
      const language = languages[languageChoice];
      
      if (language) {
        this.db.run(
          'INSERT OR REPLACE INTO users (phone, language, last_active, queries, name, location) VALUES (?, ?, datetime("now"), 0, "New User", "Odisha")',
          [phone, language],
          (err) => {
            if (err) return reject(err);
            resolve(language);
          }
        );
      } else {
        resolve(null);
      }
    });
  }

  async resetUser(phone) {
    this.db.run('DELETE FROM users WHERE phone = ?', [phone]);
    return new Promise((resolve, reject) => {
      this.db.run('DELETE FROM users WHERE phone = ?', [phone], (err) => err ? reject(err) : resolve());
    });
  }

  getHealthTopicResponse(choice, userLanguage) {
    const topics = {
      '1': 'alerts',
      '2': 'diseases', 
      '3': 'viral',
      '4': 'symptoms',
      '5': 'help',
      '6': 'emergency'
    };
    
    const topic = topics[choice];
    return this.processHealthQuery(topic, userLanguage);
  }

  getLanguageConfirmation(language) {
    if (language === 'Odia') {
      return `✅ ଓଡ଼ିଆ ଭାଷା ଚୟନ କରାଯାଇଛି!

🏥 ମୁଁ ଆପଣଙ୍କର ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ। ପଚାରନ୍ତୁ:

1️⃣ ନିକଟସ୍ଥ ଆଲର୍ଟ
2️⃣ ରୋଗ ବିଷୟରେ
3️⃣ ଭାଇରାଲ ସଂକ୍ରମଣ
4️⃣ ଲକ୍ଷଣ ଚିହ୍ନଟ
5️⃣ ଅନ୍ୟ ସାହାଯ୍ୟ
6️⃣ ଜରୁରୀ ନମ୍ବର

0️⃣ ନୂଆ ଚାଟ୍ ଆରମ୍ଭ କରନ୍ତୁ

Reply with number (1-6 or 0)`;
    } else if (language === 'Hindi') {
      return `✅ हिंदी भाषा चुनी गई!

🏥 मैं आपका स्वास्थ्य सहायक हूं। पूछें:

1️⃣ नजदीकी अलर्ट
2️⃣ बीमारियों के बारे में
3️⃣ वायरल संक्रमण
4️⃣ लक्षण पहचान
5️⃣ अन्य सहायता
6️⃣ आपातकालीन नंबर

0️⃣ नई चैट शुरू करें

Reply with number (1-6 or 0)`;
    } else {
      return `✅ English selected!

🏥 I'm your health assistant. Ask about:

1️⃣ Alerts Near Me
2️⃣ About Diseases
3️⃣ Viral Infections
4️⃣ Symptoms Check
5️⃣ Other Help
6️⃣ Emergency Numbers

0️⃣ Start new chat

Reply with number (1-6 or 0)`;
    }
  }

  processHealthQuery(query, userLanguage = 'English') {
    const lowerQuery = query.toLowerCase();
    
    // Handle language selection
    if (['1', '2', '3'].includes(query.trim())) {
      const languages = { '1': 'Odia', '2': 'Hindi', '3': 'English' };
      const selectedLang = languages[query.trim()];
      
      if (selectedLang === 'Odia') {
        return {
          text: `✅ ଓଡ଼ିଆ ଭାଷା ଚୟନ କରାଯାଇଛି!

🏥 ମୁଁ ଆପଣଙ୍କର ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ। ପଚାରନ୍ତୁ:
• ଜ୍ୱର
• ଟିକା
• ଡେଙ୍ଗୁ
• ମ୍ୟାଲେରିଆ
• ଜରୁରୀ`,
          accuracy: 0.95
        };
      } else if (selectedLang === 'Hindi') {
        return {
          text: `✅ हिंदी भाषा चुनी गई!

🏥 मैं आपका स्वास्थ्य सहायक हूं। पूछें:
• बुखार
• टीकाकरण
• डेंगू
• मलेरिया
• आपातकाल`,
          accuracy: 0.95
        };
      } else {
        return {
          text: `✅ English selected!

🏥 I'm your health assistant. Ask about:
• Fever
• Vaccination
• Dengue
• Malaria
• Emergency`,
          accuracy: 0.95
        };
      }
    }
    
    // Greetings based on language
    if (lowerQuery.includes('ନମସ୍କାର') || lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('नमस्ते')) {
      if (userLanguage === 'Odia') {
        return {
          text: `ନମସ୍କାର! 🙏 ମୁଁ ଆପଣଙ୍କର ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ। ମୁଁ ଆପଣଙ୍କୁ ସାହାଯ୍ୟ କରିପାରିବି:

🏥 ରୋଗର ଲକ୍ଷଣ ବିଷୟରେ
💉 ଟିକାକରଣ ସୂଚୀ
🚨 ରୋଗ ବିସ୍ତାର ସତର୍କତା
🩺 ପ୍ରତିରୋଧମୂଳକ ଯତ୍ନ

କିଛି ପଚାରନ୍ତୁ!`,
          accuracy: 0.95
        };
      } else if (userLanguage === 'Hindi') {
        return {
          text: `नमस्ते! 🙏 मैं आपका स्वास्थ्य सहायक हूं। मैं आपकी मदद कर सकता हूं:

🏥 रोग के लक्षणों के बारे में
💉 टीकाकरण कार्यक्रम
🚨 बीमारी फैलने की चेतावनी
🩺 रोकथाम की देखभाल

कुछ पूछें!`,
          accuracy: 0.95
        };
      } else {
        return {
          text: `Hello! 🙏 I'm your health assistant. I can help you with:

🏥 Disease symptoms
💉 Vaccination schedules
🚨 Outbreak alerts
🩺 Preventive care

Ask me anything!`,
          accuracy: 0.95
        };
      }
    }

    if (lowerQuery.includes('alerts') || lowerQuery.includes('ଆଲର୍ଟ') || lowerQuery.includes('अलर्ट')) {
      if (userLanguage === 'English') {
        return {
          text: `🚨 Health Alerts Near You:

📍 Odisha State Alerts:
• Dengue outbreak in Bhubaneswar
• Malaria cases rising in Cuttack
• Chikungunya alert in Puri

⚠️ Prevention measures:
• Use mosquito nets
• Remove stagnant water
• Wear full-sleeve clothes

For latest updates: Call 104`,
          accuracy: 0.92
        };
      } else if (userLanguage === 'Hindi') {
        return {
          text: `🚨 आपके नजदीक स्वास्थ्य अलर्ट:

📍 ओडिशा राज्य अलर्ट:
• भुवनेश्वर में डेंगू का प्रकोप
• कटक में मलेरिया के बढ़ते मामले
• पुरी में चिकनगुनिया अलर्ट

⚠️ बचाव के उपाय:
• मच्छरदानी का उपयोग करें
• जमा पानी हटाएं
• पूरे कपड़े पहनें

नवीनतम अपडेट: 104 कॉल करें`,
          accuracy: 0.92
        };
      } else {
        return {
          text: `🚨 ଆପଣଙ୍କ ନିକଟସ୍ଥ ସ୍ୱାସ୍ଥ୍ୟ ଆଲର୍ଟ:

📍 ଓଡ଼ିଶା ରାଜ୍ୟ ଆଲର୍ଟ:
• ଭୁବନେଶ୍ୱରରେ ଡେଙ୍ଗୁ ବିସ୍ତାର
• କଟକରେ ମ୍ୟାଲେରିଆ ମାମଲା ବୃଦ୍ଧି
• ପୁରୀରେ ଚିକନଗୁନିଆ ଆଲର୍ଟ

⚠️ ପ୍ରତିରୋଧ ଉପାୟ:
• ମଶାରୀ ବ୍ୟବହାର କରନ୍ତୁ
• ଜମା ପାଣି ସଫା କରନ୍ତୁ
• ପୂର୍ଣ୍ଣ ପୋଷାକ ପିନ୍ଧନ୍ତୁ

ନୂତନ ଅପଡେଟ୍: 104 କଲ କରନ୍ତୁ`,
          accuracy: 0.92
        };
      }
    }

    if (lowerQuery.includes('diseases') || lowerQuery.includes('ରୋଗ') || lowerQuery.includes('बीमारी')) {
      if (userLanguage === 'English') {
        return {
          text: `🏥 Common Diseases Information:

🦠 Vector-borne:
• Dengue, Malaria, Chikungunya
• Japanese Encephalitis

🫁 Respiratory:
• Tuberculosis, Pneumonia
• COVID-19, Influenza

💧 Water-borne:
• Diarrhea, Cholera, Typhoid
• Hepatitis A & E

🍽️ Food-borne:
• Food poisoning, Gastroenteritis

For specific info, ask about any disease!`,
          accuracy: 0.90
        };
      } else if (userLanguage === 'Hindi') {
        return {
          text: `🏥 सामान्य बीमारियों की जानकारी:

🦠 वेक्टर जनित:
• डेंगू, मलेरिया, चिकनगुनिया
• जापानी इंसेफेलाइटिस

🫁 श्वसन संबंधी:
• तपेदिक, निमोनिया
• कोविड-19, इन्फ्लूएंजा

💧 जल जनित:
• दस्त, हैजा, टाइफाइड
• हेपेटाइटिस ए और ई

🍽️ भोजन जनित:
• फूड पॉइजनिंग, गैस्ट्रोएंटेराइटिस

विशिष्ट जानकारी के लिए किसी भी बीमारी के बारे में पूछें!`,
          accuracy: 0.90
        };
      } else {
        return {
          text: `🏥 ସାଧାରଣ ରୋଗ ସମ୍ପର୍କୀୟ ସୂଚନା:

🦠 ଭେକ୍ଟର ଜନିତ:
• ଡେଙ୍ଗୁ, ମ୍ୟାଲେରିଆ, ଚିକନଗୁନିଆ
• ଜାପାନୀ ଏନସେଫାଲାଇଟିସ

🫁 ଶ୍ୱାସକ୍ରିୟା ସମ୍ବନ୍ଧୀୟ:
• ଯକ୍ଷ୍ମା, ନିମୋନିଆ
• କୋଭିଡ-19, ଇନଫ୍ଲୁଏଞ୍ଜା

💧 ଜଳ ଜନିତ:
• ଡାଇରିଆ, କଲେରା, ଟାଇଫଏଡ
• ହେପାଟାଇଟିସ ଏ ଓ ଇ

🍽️ ଖାଦ୍ୟ ଜନିତ:
• ଫୁଡ ପଏଜନିଂ, ଗ୍ୟାସ୍ଟ୍ରୋଏଣ୍ଟେରାଇଟିସ

ନିର୍ଦ୍ଦିଷ୍ଟ ସୂଚନା ପାଇଁ କୌଣସି ରୋଗ ବିଷୟରେ ପଚାରନ୍ତୁ!`,
          accuracy: 0.90
        };
      }
    }

    if (lowerQuery.includes('viral') || lowerQuery.includes('ଭାଇରାଲ') || lowerQuery.includes('वायरल')) {
      if (userLanguage === 'English') {
        return {
          text: `🦠 Viral Infections:

🌡️ Common Symptoms:
• Fever, body ache
• Cough, cold, sore throat
• Headache, fatigue
• Loss of appetite

🛡️ Prevention:
• Wash hands frequently
• Wear masks in crowded places
• Maintain social distance
• Boost immunity with healthy diet

⚠️ When to see doctor:
• High fever (>101°F)
• Difficulty breathing
• Persistent symptoms >3 days

Emergency: 108`,
          accuracy: 0.88
        };
      } else if (userLanguage === 'Hindi') {
        return {
          text: `🦠 वायरल संक्रमण:

🌡️ सामान्य लक्षण:
• बुखार, शरीर में दर्द
• खांसी, जुकाम, गले में खराश
• सिरदर्द, थकान
• भूख न लगना

🛡️ बचाव:
• बार-बार हाथ धोएं
• भीड़ में मास्क पहनें
• सामाजिक दूरी बनाए रखें
• स्वस्थ आहार से रोग प्रतिरोधक क्षमता बढ़ाएं

⚠️ डॉक्टर से कब मिलें:
• तेज बुखार (>101°F)
• सांस लेने में कठिनाई
• 3 दिन से अधिक लक्षण

आपातकाल: 108`,
          accuracy: 0.88
        };
      } else {
        return {
          text: `🦠 ଭାଇରାଲ ସଂକ୍ରମଣ:

🌡️ ସାଧାରଣ ଲକ୍ଷଣ:
• ଜ୍ୱର, ଶରୀର ଯନ୍ତ୍ରଣା
• କାଶ, ଥଣ୍ଡା, ଗଳା ଯନ୍ତ୍ରଣା
• ମୁଣ୍ଡବିନ୍ଧା, କ୍ଳାନ୍ତି
• ଭୋକ ନଲାଗିବା

🛡️ ପ୍ରତିରୋଧ:
• ବାରମ୍ବାର ହାତ ଧୋଇବା
• ଭିଡ଼ରେ ମାସ୍କ ପିନ୍ଧିବା
• ସାମାଜିକ ଦୂରତା ବଜାୟ ରଖିବା
• ସୁସ୍ଥ ଖାଦ୍ୟରେ ରୋଗ ପ୍ରତିରୋଧକ ଶକ୍ତି ବୃଦ୍ଧି

⚠️ ଡାକ୍ତରଙ୍କ ପାଖକୁ କେବେ ଯିବେ:
• ଉଚ୍ଚ ଜ୍ୱର (>101°F)
• ନିଶ୍ୱାସ ନେବାରେ କଷ୍ଟ
• 3 ଦିନରୁ ଅଧିକ ଲକ୍ଷଣ

ଜରୁରୀକାଳୀନ: 108`,
          accuracy: 0.88
        };
      }
    }

    if (lowerQuery.includes('symptoms') || lowerQuery.includes('ଲକ୍ଷଣ') || lowerQuery.includes('लक्षण')) {
      if (userLanguage === 'English') {
        return {
          text: `🩺 Symptom Checker:

🌡️ Fever-related:
• High temperature (>100°F)
• Chills, sweating
• Body ache, headache

🤧 Respiratory:
• Cough (dry/wet)
• Shortness of breath
• Chest pain, sore throat

🤢 Digestive:
• Nausea, vomiting
• Diarrhea, stomach pain
• Loss of appetite

⚠️ Red flags (seek immediate help):
• Difficulty breathing
• Chest pain
• High fever with rash
• Severe dehydration

Emergency: 108`,
          accuracy: 0.85
        };
      } else if (userLanguage === 'Hindi') {
        return {
          text: `🩺 लक्षण जांच:

🌡️ बुखार संबंधी:
• तेज बुखार (>100°F)
• कंपकंपी, पसीना
• शरीर दर्द, सिरदर्द

🤧 श्वसन संबंधी:
• खांसी (सूखी/कफ वाली)
• सांस फूलना
• छाती में दर्द, गले में खराश

🤢 पाचन संबंधी:
• जी मिचलाना, उल्टी
• दस्त, पेट दर्द
• भूख न लगना

⚠️ खतरे के संकेत (तुरंत सहायता लें):
• सांस लेने में कठिनाई
• छाती में दर्द
• बुखार के साथ दाने
• गंभीर निर्जलीकरण

आपातकाल: 108`,
          accuracy: 0.85
        };
      } else {
        return {
          text: `🩺 ଲକ୍ଷଣ ଯାଞ୍ଚ:

🌡️ ଜ୍ୱର ସମ୍ବନ୍ଧୀୟ:
• ଉଚ୍ଚ ତାପମାତ୍ରା (>100°F)
• ଥଣ୍ଡା ଲାଗିବା, ଘାମ
• ଶରୀର ଯନ୍ତ୍ରଣା, ମୁଣ୍ଡବିନ୍ଧା

🤧 ଶ୍ୱାସକ୍ରିୟା ସମ୍ବନ୍ଧୀୟ:
• କାଶ (ଶୁଖିଲା/କଫ ସହିତ)
• ନିଶ୍ୱାସ ଫୁଲିବା
• ଛାତି ଯନ୍ତ୍ରଣା, ଗଳା ଯନ୍ତ୍ରଣା

🤢 ହଜମ ସମ୍ବନ୍ଧୀୟ:
• ବାନ୍ତି ଲାଗିବା, ବାନ୍ତି
• ଡାଇରିଆ, ପେଟ ଯନ୍ତ୍ରଣା
• ଭୋକ ନଲାଗିବା

⚠️ ବିପଦ ସଙ୍କେତ (ତୁରନ୍ତ ସାହାଯ୍ୟ ନିଅନ୍ତୁ):
• ନିଶ୍ୱାସ ନେବାରେ କଷ୍ଟ
• ଛାତି ଯନ୍ତ୍ରଣା
• ଜ୍ୱର ସହିତ ଦାଗ
• ଗମ୍ଭୀର ଜଳଶୂନ୍ୟତା

ଜରୁରୀକାଳୀନ: 108`,
          accuracy: 0.85
        };
      }
    }

    if (lowerQuery.includes('help') || lowerQuery.includes('ସାହାଯ୍ୟ') || lowerQuery.includes('सहायता')) {
      if (userLanguage === 'English') {
        return {
          text: `🤝 Other Health Help:

🏥 Healthcare Services:
• Find nearest hospital: 104
• Blood bank locator: 1910
• Ambulance service: 108
• Poison control: 1066

💊 Medicine & Treatment:
• Generic medicine info
• Vaccination schedules
• Health insurance queries
• Medicine side effects

🧘 Wellness Support:
• Mental health helpline: 9152987821
• Nutrition guidance
• Exercise recommendations
• Stress management

📱 Digital Health:
• Aarogya Setu app
• e-Sanjeevani telemedicine
• CoWIN vaccination portal

Type specific topic for detailed help!`,
          accuracy: 0.90
        };
      } else if (userLanguage === 'Hindi') {
        return {
          text: `🤝 अन्य स्वास्थ्य सहायता:

🏥 स्वास्थ्य सेवाएं:
• नजदीकी अस्पताल खोजें: 104
• ब्लड बैंक लोकेटर: 1910
• एम्बुलेंस सेवा: 108
• जहर नियंत्रण: 1066

💊 दवा और उपचार:
• जेनेरिक दवा की जानकारी
• टीकाकरण कार्यक्रम
• स्वास्थ्य बीमा प्रश्न
• दवा के साइड इफेक्ट्स

🧘 कल्याण सहायता:
• मानसिक स्वास्थ्य हेल्पलाइन: 9152987821
• पोषण मार्गदर्शन
• व्यायाम सुझाव
• तनाव प्रबंधन

📱 डिजिटल स्वास्थ्य:
• आरोग्य सेतु ऐप
• ई-संजीवनी टेलीमेडिसिन
• CoWIN वैक्सीनेशन पोर्टल

विस्तृत सहायता के लिए विशिष्ट विषय टाइप करें!`,
          accuracy: 0.90
        };
      } else {
        return {
          text: `🤝 ଅନ୍ୟ ସ୍ୱାସ୍ଥ୍ୟ ସାହାଯ୍ୟ:

🏥 ସ୍ୱାସ୍ଥ୍ୟ ସେବା:
• ନିକଟସ୍ଥ ହସ୍ପିଟାଲ ଖୋଜନ୍ତୁ: 104
• ବ୍ଲଡ ବ୍ୟାଙ୍କ ଲୋକେଟର: 1910
• ଆମ୍ବୁଲାନ୍ସ ସେବା: 108
• ବିଷ ନିୟନ୍ତ୍ରଣ: 1066

💊 ଔଷଧ ଓ ଚିକିତ୍ସା:
• ଜେନେରିକ ଔଷଧ ସୂଚନା
• ଟିକାକରଣ କାର୍ଯ୍ୟସୂଚୀ
• ସ୍ୱାସ୍ଥ୍ୟ ବୀମା ପ୍ରଶ୍ନ
• ଔଷଧର ପାର୍ଶ୍ୱ ପ୍ରଭାବ

🧘 କଲ୍ୟାଣ ସହାୟତା:
• ମାନସିକ ସ୍ୱାସ୍ଥ୍ୟ ହେଲ୍ପଲାଇନ: 9152987821
• ପୋଷଣ ମାର୍ଗଦର୍ଶନ
• ବ୍ୟାୟାମ ପରାମର୍ଶ
• ଚାପ ପରିଚାଳନା

📱 ଡିଜିଟାଲ ସ୍ୱାସ୍ଥ୍ୟ:
• ଆରୋଗ୍ୟ ସେତୁ ଆପ
• ଇ-ସଞ୍ଜୀବନୀ ଟେଲିମେଡିସିନ
• CoWIN ଟିକାକରଣ ପୋର୍ଟାଲ

ବିସ୍ତୃତ ସାହାଯ୍ୟ ପାଇଁ ନିର୍ଦ୍ଦିଷ୍ଟ ବିଷୟ ଟାଇପ କରନ୍ତୁ!`,
          accuracy: 0.90
        };
      }
    }

    if (lowerQuery.includes('fever') || lowerQuery.includes('ଜ୍ୱର') || lowerQuery.includes('ବୁଖାର') || lowerQuery.includes('बुखार')) {
      if (userLanguage === 'English') {
        return {
          text: `🌡️ Fever Information:

Symptoms: Body temperature above 100°F
Care:
• Drink plenty of water
• Take rest
• Apply cold compress

⚠️ If fever persists for more than 2 days, consult doctor immediately.

Emergency: Call 108`,
          accuracy: 0.88
        };
      } else if (userLanguage === 'Hindi') {
        return {
          text: `🌡️ बुखार की जानकारी:

लक्षण: शरीर का तापमान 100°F से ऊपर
देखभाल:
• अधिक पानी पिएं
• आराम करें
• ठंडी पट्टी लगाएं

⚠️ यदि 2 दिन से अधिक बुखार रहे, तुरंत डॉक्टर से मिलें।

आपातकाल: 108 कॉल करें`,
          accuracy: 0.88
        };
      } else {
        return {
          text: `🌡️ ଜ୍ୱର ବିଷୟରେ ସୂଚନା:

ଲକ୍ଷଣ: ଶରୀରର ତାପମାତ୍ରା 100°F ଉପରେ
ଯତ୍ନ:
• ଅଧିକ ପାଣି ପିଅନ୍ତୁ
• ବିଶ୍ରାମ ନିଅନ୍ତୁ
• ଥଣ୍ଡା ସେକ ଦିଅନ୍ତୁ

⚠️ ଯଦି 2 ଦିନରୁ ଅଧିକ ଜ୍ୱର ରହେ, ତୁରନ୍ତ ଡାକ୍ତରଙ୍କ ପାଖକୁ ଯାଆନ୍ତୁ।

ଜରୁରୀକାଳୀନ: 108 କଲ କରନ୍ତୁ`,
          accuracy: 0.88
        };
      }
    }

    if (lowerQuery.includes('vaccination') || lowerQuery.includes('vaccine') || lowerQuery.includes('ଟିକା')) {
      return {
        text: `💉 ଟିକାକରଣ ସୂଚୀ:

👶 ଶିଶୁ ଟିକା:
• ଜନ୍ମ: BCG, OPV, Hepatitis B
• 6 ସପ୍ତାହ: DPT, OPV, Rotavirus
• 10 ସପ୍ତାହ: DPT, OPV, Rotavirus
• 14 ସପ୍ତାହ: DPT, OPV, Rotavirus

👨‍👩‍👧‍👦 ବୟସ୍କ:
• ବାର୍ଷିକ ଫ୍ଲୁ ଟିକା
• COVID-19 ବୁଷ୍ଟର
• Tetanus (10 ବର୍ଷରେ ଥରେ)

ନିକଟସ୍ଥ PHC କେନ୍ଦ୍ରରେ ଯାଆନ୍ତୁ।`,
        accuracy: 0.92
      };
    }

    if (lowerQuery.includes('dengue') || lowerQuery.includes('ଡେଙ୍ଗୁ')) {
      return {
        text: `🦟 ଡେଙ୍ଗୁ ପ୍ରତିରୋଧ:

ପ୍ରତିରୋଧ:
• ଜମା ପାଣି ସଫା କରନ୍ତୁ
• ମଶାରୀ ବ୍ୟବହାର କରନ୍ତୁ
• ପୂର୍ଣ୍ଣ ହାତ ପୋଷାକ ପିନ୍ଧନ୍ତୁ

ଲକ୍ଷଣ:
• ହଠାତ୍ ଉଚ୍ଚ ଜ୍ୱର
• ମୁଣ୍ଡବିନ୍ଧା
• ମାଂସପେଶୀ ଯନ୍ତ୍ରଣା
• ଚର୍ମରେ ଦାଗ

⚠️ ଲକ୍ଷଣ ଦେଖାଗଲେ ତୁରନ୍ତ ଡାକ୍ତରଙ୍କ ପାଖକୁ ଯାଆନ୍ତୁ।`,
        accuracy: 0.90
      };
    }

    if (lowerQuery.includes('malaria') || lowerQuery.includes('ମ୍ୟାଲେରିଆ')) {
      return {
        text: `🦟 ମ୍ୟାଲେରିଆ ପ୍ରତିରୋଧ:

ପ୍ରତିରୋଧ:
• ମଶାରୀ ବ୍ୟବହାର କରନ୍ତୁ
• ମଶା ନିବାରକ ଲଗାନ୍ତୁ
• ଜମା ପାଣି ସଫା କରନ୍ତୁ

ଲକ୍ଷଣ:
• ଥଣ୍ଡା ଲାଗିବା ସହ ଜ୍ୱର
• ମୁଣ୍ଡବିନ୍ଧା
• ବାନ୍ତି

⚠️ ଲକ୍ଷଣ ଦେଖାଗଲେ ତୁରନ୍ତ ପରୀକ୍ଷା କରାନ୍ତୁ।
ନିକଟସ୍ଥ PHC: 104 କଲ କରନ୍ତୁ`,
        accuracy: 0.89
      };
    }

    if (lowerQuery.includes('emergency') || lowerQuery.includes('ଜରୁରୀ') || lowerQuery.includes('help')) {
      return {
        text: `🚨 ଜରୁରୀକାଳୀନ ସେବା:

📞 ଜରୁରୀ ନମ୍ବର:
• 108 - ଆମ୍ବୁଲାନ୍ସ
• 102 - ମାଗଣା ଡାକ୍ତରୀ ସେବା
• 104 - ସ୍ୱାସ୍ଥ୍ୟ ହେଲ୍ପଲାଇନ
• 1075 - COVID ହେଲ୍ପଲାଇନ

🏥 ନିକଟସ୍ଥ ସ୍ୱାସ୍ଥ୍ୟ କେନ୍ଦ୍ର ଖୋଜିବା ପାଇଁ 104 କଲ କରନ୍ତୁ।

ଗମ୍ଭୀର ଅବସ୍ଥାରେ ତୁରନ୍ତ 108 କଲ କରନ୍ତୁ।`,
        accuracy: 0.95
      };
    }

    // Default response based on language
    if (userLanguage === 'English') {
      return {
        text: `🙏 Thank you for your health query.

I can help with:
• Fever, Dengue, Malaria information
• Vaccination schedules
• Emergency services

For specific medical advice, consult qualified healthcare providers.

Emergency: Call 108`,
        accuracy: 0.75
      };
    } else if (userLanguage === 'Hindi') {
      return {
        text: `🙏 आपके प्रश्न के लिए धन्यवाद।

मैं मदद कर सकता हूं:
• बुखार, डेंगू, मलेरिया के बारे में
• टीकाकरण अनुसूची
• आपातकालीन सेवाएं

विशिष्ट चिकित्सा सलाह के लिए योग्य डॉक्टर से संपर्क करें।

आपातकाल: 108 कॉल करें`,
        accuracy: 0.75
      };
    } else {
      return {
        text: `🙏 ଆପଣଙ୍କ ପ୍ରଶ୍ନ ପାଇଁ ଧନ୍ୟବାଦ।

ମୁଁ ସାହାଯ୍ୟ କରିପାରିବି:
• ଜ୍ୱର, ଡେଙ୍ଗୁ, ମ୍ୟାଲେରିଆ ବିଷୟରେ
• ଟିକାକରଣ ସୂଚୀ
• ଜରୁରୀକାଳୀନ ସେବା

ନିର୍ଦ୍ଦିଷ୍ଟ ଚିକିତ୍ସା ପରାମର୍ଶ ପାଇଁ ଯୋଗ୍ୟ ଡାକ୍ତରଙ୍କ ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।

ଜରୁରୀକାଳୀନ: 108 କଲ କରନ୍ତୁ`,
        accuracy: 0.75
      };
    }
  }

  async storeQuery(phone, query, response, accuracy) {
    // Handle language selection
    if (['1', '2', '3'].includes(query.trim())) {
      const language = await this.setUserLanguage(phone, query.trim());
      if (language) return;
    }
    // This logic is redundant and should be handled in `handleMessage`
    // if (['1', '2', '3'].includes(query.trim())) {
    //   const language = await this.setUserLanguage(phone, query.trim());
    //   if (language) return;
    // }

    this.db.run(
      'INSERT INTO queries (query_text, response_text, accuracy_score) VALUES (?, ?, ?)',
      [query, response, accuracy],
      (err) => {
        if (err) console.error('Database error:', err);
      }
    );
    await new Promise((resolve, reject) => {
      this.db.run(
        'INSERT INTO queries (query_text, response_text, accuracy_score) VALUES (?, ?, ?)',
        [query, response, accuracy],
        (err) => (err ? reject(err) : resolve())
      );
    });

    // Update user activity
    this.db.run(
      'UPDATE users SET last_active = datetime("now"), queries = queries + 1 WHERE phone = ?',
      [phone],
      (err) => {
        if (err) console.error('User update error:', err);
      }
    );
    await new Promise((resolve, reject) => {
      this.db.run(
        'UPDATE users SET last_active = datetime("now"), queries = queries + 1 WHERE phone = ?',
        [phone],
        (err) => (err ? reject(err) : resolve())
      );
    });
  }

  start() {
    this.client.initialize();
  }
}

module.exports = WhatsAppBot;
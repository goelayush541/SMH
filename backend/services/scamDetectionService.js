const natural = require('natural');
const { WordTokenizer } = natural;
const tokenizer = new WordTokenizer();

// Keywords associated with pump and dump schemes
const pumpAndDumpKeywords = [
  'moon', 'rocket', 'pump', 'dump', 'to the moon', 'get rich', 'quick money',
  'guaranteed', '100%', 'insider', 'secret', 'limited time', 'act now'
];

// Keywords associated with fake news
const fakeNewsKeywords = [
  'breaking', 'urgent', 'exclusive', 'secret', 'confidential', 'leaked',
  'official', 'government', 'regulatory', 'approval', 'denial'
];

exports.detectPumpAndDump = (text) => {
  const tokens = tokenizer.tokenize(text.toLowerCase());
  let score = 0;
  
  pumpAndDumpKeywords.forEach(keyword => {
    if (text.toLowerCase().includes(keyword)) {
      score += 0.1;
    }
  });
  
  // Check for excessive emojis
  const emojiCount = (text.match(/[\u{1F300}-\u{1F6FF}]/gu) || []).length;
  if (emojiCount > 3) score += 0.2;
  
  // Check for excessive excitement (multiple exclamation marks)
  const exclamationCount = (text.match(/!/g) || []).length;
  if (exclamationCount > 2) score += 0.1;
  
  return Math.min(1, score);
};

exports.detectFakeNews = (text) => {
  const tokens = tokenizer.tokenize(text.toLowerCase());
  let score = 0;
  
  fakeNewsKeywords.forEach(keyword => {
    if (text.toLowerCase().includes(keyword)) {
      score += 0.15;
    }
  });
  
  // Check for urgency language
  if (text.toLowerCase().includes('urgent') || text.toLowerCase().includes('immediately')) {
    score += 0.2;
  }
  
  return Math.min(1, score);
};
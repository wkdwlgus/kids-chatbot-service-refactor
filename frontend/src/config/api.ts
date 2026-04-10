const API_BASE_URL = import.meta.env.MODE === 'development' 
  ? 'http://localhost:8080' 
  : 'https://api.aigo.ai.kr';

export { API_BASE_URL };

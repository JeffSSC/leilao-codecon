import axios from "axios";

const health = await axios.get(
  "http://localhost:8000/health"
);

interface DadosAPI {
  message: string;
}

let executando = true;

export async function iniciarPolling(): Promise<void> {
  if (!executando) return;

  try {
    const { data } = await axios.get<DadosAPI>('http://localhost:8000/health');
    console.log('Dados recebidos:', data);
  } catch (error) {
    console.error('Erro na requisição:', error);
  } finally {
    // Agenda a próxima execução apenas após a atual terminar
    if (executando) {
      setTimeout(iniciarPolling, 2000);
    }
  }
}

// Para interromper posteriormente:
// executando = false;


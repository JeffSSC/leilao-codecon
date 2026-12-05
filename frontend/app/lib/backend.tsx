import axios from "axios";

const health = await axios.get(
  "http://localhost:8000/health"
);

interface DadosAPI {
  message: string;
}

interface Oferta {
  produto_id: number;
  nome: string;
  descricao: string;
  preco: number;
  preco_minimo: number;
}

let executando = true;

export async function iniciarPolling(): Promise<void> {
  if (!executando) return;

  try {
    const { data } = await axios.get<DadosAPI>('http://localhost:8000/health');
    console.log('Dados recebidos:', data);
  } catch (error) {
    console.error('Erro na requisição:', error);
  }
}

export async function pegarOferta(): Promise<void> {
  try {
    const { data } = await axios.get<Oferta>('http://localhost:8000/ofertas');
  } catch (error) {
    console.error('Erro na requisição:', error);
  }
}


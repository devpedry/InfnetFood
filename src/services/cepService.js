export async function fetchAddressByCep(cep) {
  const cleanedCep = cep.replace(/\D/g, '');

  if (cleanedCep.length !== 8) {
    throw new Error('CEP inválido.');
  }

  const response = await fetch(`https://viacep.com.br/ws/${cleanedCep}/json/`);
  const data = await response.json(); 

  if (data.erro) {
    throw new Error('CEP não encontrado.');
  }

  return data;
}
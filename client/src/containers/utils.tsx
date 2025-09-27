import axios from 'axios';

export const getUrl = async (endpoint: string, config?: any) => {
  return await axios({
    method: 'GET',
    url: `http://localhost:3000/${endpoint}`,
    ...config,
  });
}

export const postUrl = async (endpoint: string, body?: any) => {
    console.log("inside uey73863846384", body)
    return await axios({
      method: 'POST',
      url: `http://localhost:3000/${endpoint}`,
      data: body
    });
  }
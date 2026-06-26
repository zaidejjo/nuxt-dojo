export default defineEventHandler(async (event) => {


  // const { name } = getQuery(event);

  // const { age } = await readBody(event)


  const { data }  = await $fetch('https://api.currencyapi.com/v3/latest?apikey=cur_live_1ZBdiimyQS0yKCv5FqiSNnWH1fI7842tdRZ0K0zh')


  // return { message: `Hi ${name}, you are ${age} years old` };
  return data;


});

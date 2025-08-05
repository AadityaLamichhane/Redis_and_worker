
import {createClient } from 'redis'
const client = createClient();
async function main(){
    await client.connect();
    while(1){

        const responce = await client.brPop("submission",0 );
        console.log(responce);
        await new Promise((resolve)=>setTimeout(resolve,100));
        console.log("Processed the task ");
    }
}
main();

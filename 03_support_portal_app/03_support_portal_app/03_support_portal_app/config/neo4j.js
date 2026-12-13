const neo4j=require('neo4j-driver');
require('dotenv').config();
const driver=neo4j.driver(
  process.env.NEO4J_URI,
  neo4j.auth.basic(process.env.NEO4J_USER,process.env.NEO4J_PASSWORD)
);
async function runCypher(query,params={}){
  const session=driver.session();
  try{
    const res=await session.run(query,params);
    return res.records.map(r=>r.toObject());
  }finally{
    await session.close();
  }
}
module.exports={driver,runCypher};

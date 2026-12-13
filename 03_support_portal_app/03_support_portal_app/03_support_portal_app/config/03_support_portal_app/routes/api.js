const express=require('express');
const {runCypher}=require('../config/neo4j');
const router=express.Router();
router.get('/tickets',async(req,res)=>{
  try{
    const rows=await runCypher(`
      MATCH (c:Customer)-[:RAISED]->(t:Ticket)-[:ASSIGNED_TO]->(a:Agent)-[:WORKS_IN]->(d:Department)
      OPTIONAL MATCH (t)-[:CATEGORIZED_AS]->(cat:Category)
      RETURN t.ticket_id AS id,t.subject AS subject,t.priority AS priority,
             t.status AS status,t.channel AS channel,c.name AS customer,
             a.name AS agent,d.name AS department,cat.name AS category
      ORDER BY t.ticket_id
    `);
    res.json(rows);
  }catch(e){res.status(500).json({error:e.message});}
});
router.get('/ai-suggestions',async(req,res)=>{
  try{
    const rows=await runCypher(`
      MATCH (t:Ticket)-[:HAS_SUGGESTION]->(s:Suggestion)-[:REFERS_TO]->(a:Article)
      RETURN t.ticket_id AS ticket_id,t.subject AS subject,
             s.suggested_response AS response,s.conf_score AS confidence,
             a.title AS article
      ORDER BY s.conf_score DESC
    `);
    res.json(rows);
  }catch(e){res.status(500).json({error:e.message});}
});
router.get('/workload',async(req,res)=>{
  try{
    const rows=await runCypher(`
      MATCH (a:Agent)-[:WORKS_IN]->(d:Department)
      OPTIONAL MATCH (a)<-[:ASSIGNED_TO]-(t:Ticket)
      RETURN a.name AS agent,a.role AS role,d.name AS department,
             a.skills AS skills,count(t) AS ticket_count
      ORDER BY ticket_count DESC
    `);
    res.json(rows);
  }catch(e){res.status(500).json({error:e.message});}
});
router.post('/tickets',async(req,res)=>{
  const {ticket_id,cust_id,agent_id,cat_id,subject,description,priority,channel}=req.body;
  try{
    await runCypher(`
      MATCH (c:Customer {cust_id:toInteger($cust_id)}),
            (a:Agent {agent_id:toInteger($agent_id)}),
            (cat:Category {cat_id:toInteger($cat_id)})
      CREATE (t:Ticket {
        ticket_id:toInteger($ticket_id),
        subject:$subject,
        description:$description,
        priority:$priority,
        status:'Open',
        channel:$channel
      })
      CREATE (c)-[:RAISED]->(t)
      CREATE (t)-[:ASSIGNED_TO]->(a)
      CREATE (t)-[:CATEGORIZED_AS]->(cat)
    `,{ticket_id,cust_id,agent_id,cat_id,subject,description,priority,channel});
    res.json({ok:true});
  }catch(e){res.status(500).json({error:e.message});}
});
router.patch('/tickets/:id',async(req,res)=>{
  try{
    await runCypher(`
      MATCH (t:Ticket {ticket_id:toInteger($id)})
      SET t.status=$status
    `,{id:req.params.id,status:req.body.status});
    res.json({ok:true});
  }catch(e){res.status(500).json({error:e.message});}
});
module.exports=router;

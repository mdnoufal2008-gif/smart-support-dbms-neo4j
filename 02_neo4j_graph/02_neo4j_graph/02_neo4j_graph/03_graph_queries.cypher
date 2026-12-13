MATCH (c:Customer)-[:RAISED]->(t:Ticket)-[:ASSIGNED_TO]->(:Agent)-[:WORKS_IN]->(d:Department)
RETURN c.name,t.subject,d.name;

MATCH (t:Ticket)-[:HAS_SUGGESTION]->(s:Suggestion)-[:REFERS_TO]->(a:Article)
RETURN t.ticket_id,s.conf_score,a.title
ORDER BY s.conf_score DESC;

MATCH (a:Agent)<-[:ASSIGNED_TO]-(t:Ticket)
RETURN a.name,count(t) AS tickets
ORDER BY tickets DESC;

MATCH p=shortestPath((c:Customer {cust_id:101})-[*..6]-(a:Article {article_id:401}))
RETURN length(p);

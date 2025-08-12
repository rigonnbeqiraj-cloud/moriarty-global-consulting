export function OrgJsonLd(){
  const data={ "@context":"https://schema.org","@type":"Organization","name":"Moriarty Global Consulting","url":"https://example.com","logo":"https://example.com/logo.svg","sameAs":[]}
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data)}}/>
}

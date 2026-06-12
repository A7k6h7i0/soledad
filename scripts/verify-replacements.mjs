const replacements = {
  "photo-1555992336-fb0d2c7577fa": "photo-1544551763-46a013bb70d5",
  "photo-1494438639946-1fcd1adc45e": "photo-1501183630632-a033753af5c0",
  "photo-1506377247377-2ecb89819a1b": "photo-1510812431401-41d2bd2722f9",
  "photo-1476514525535-07fb3d4ca267": "photo-1501785887231-ed3e121b8512",
  "photo-1483728642382-8d3e8281063b": "photo-1483728642382-8d3e8281063b-replace",
  "photo-1483982258113-b70a75473c74": "photo-1445205170230-053b83016050",
  "photo-1606144042614-b2417e99c4e9": "photo-1606813907291-d86efa5b99db",
  "photo-1558089687-2caa0b469f8b": "photo-1518336646627-87b300371e59",
  "photo-1529139574466-a303027c1d88": "photo-1509631179647-bc73c7878f91",
};

// fix brazil id
replacements["photo-1483728642382-8d3e8281063b"] = "photo-1516306580123-e6c875a38765";

for (const [oldId, newId] of Object.entries(replacements)) {
  for (const id of [oldId, newId]) {
    const url = `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;
    const r = await fetch(url, { method: "HEAD" });
    console.log(r.status, id);
  }
  console.log("---");
}

import { expect, it } from "vitest";
import { ProxyRequestClient } from "../src/index.js";
import type { Postal } from "../src/models.js";

it("lists and retrieves ZIP codes for a package and preserves the ZIP in proxy generation", async () => {
  const packageId = "7ef79941-a099-4e4e-9282-a231bc683003";
  const id = "00000000-0000-4000-8000-000000000004";
  const postal: Postal = {
    id,
    code: "02108",
    country: { id: "00000000-0000-4000-8000-000000000001", code: "us", name: "United States" },
    regions: [],
    cities: [],
    count: 12,
  };
  const requests: Request[] = [];
  const client = ProxyRequestClient.withApiKey("synthetic", {
    fetch: async (input, init) => {
      const request = new Request(input, init);
      requests.push(request);
      const path = new URL(request.url).pathname;
      if (path === "/api/v1/locations/zipcodes") {
        return Response.json({ count: 1, next: null, previous: null, results: [postal] });
      }
      if (path === `/api/v1/locations/zipcodes/${id}`) return Response.json(postal);
      return Response.json({ count: 0, proxies: [] }, { status: 201 });
    },
  });

  const page = await client.locations.listZipcodes({
    packageId,
    countryCode: "us",
    code: "02108",
    limit: 1,
  });
  expect(page.results).toEqual([postal]);
  const detail = await client.locations.getZipcodeWithResponse({ packageId, id });
  expect(detail).toMatchObject({ data: postal, statusCode: 200 });
  await client.proxies.generate({
    body: {
      package_id: packageId,
      quantity: 1,
      targeting: { country: detail.data.country.code, zip: detail.data.code },
    },
  });

  expect(requests).toHaveLength(3);
  const [list, retrieve, generate] = requests as [Request, Request, Request];
  expect(Object.fromEntries(new URL(list.url).searchParams)).toEqual({
    code: "02108",
    country__code: "us",
    limit: "1",
    package_id: packageId,
  });
  expect(new URL(retrieve.url).searchParams.get("package_id")).toBe(packageId);
  expect(new URL(generate.url).pathname).toBe("/api/v1/proxies/generate");
  expect(generate.method).toBe("POST");
  expect(await generate.json()).toEqual({
    package_id: packageId,
    quantity: 1,
    targeting: { country: "us", zip: "02108" },
  });
});

import api, { route } from "@forge/api";
import * as jmespath from "jmespath";
import type {
  FetchServiceDeskPayload,
  ListQueriesPayload,
} from "../../actionpayload.ts";
import type { PagedResponse } from "./api";

/*
{
  "id": "10001",
  "projectId": "11001",
  "projectName": "IT Help Desk",
  "projectKey": "ITH",
  "_links": {
    "self": "https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/10001"
  }
*/
export interface ServiceDeskResponse {
  id: string;
  projectId: string;
  projectName: string;
  projectKey: string;
}

interface ServiceDeskResultPage extends PagedResponse {
  // In this API, the fields/expands seem to be fixed.
  values: ServiceDeskResponse[];
}

export async function fetchServiceDesk(payload: FetchServiceDeskPayload) {
  console.debug(`Request: Project Key "${payload.projectKey}"`);
  try {
    const response = await api
      .asUser()
      .requestJira(route`/rest/servicedeskapi/servicedesk`, {
        headers: {
          Accept: "application/json",
        },
      });
    console.debug(`Response: ${response.status} ${response.statusText}`);
    // console.debug(JSON.stringify(await response.json()));
    if (response.ok) {
      console.debug(`Success: Project Key "${payload.projectKey}"`);
      const responseJson = (await response.json()) as ServiceDeskResultPage;
      if (responseJson.start + responseJson.limit < responseJson.size) {
        // TODO: then iterate to get more pages
      }
      console.debug(
        `Service Desks: size=${responseJson.size}, isLastPage=${responseJson.isLastPage}`,
      );
      const [oneServiceDesk] = new Set(
        jmespath.search(
          responseJson,
          `values[?projectKey==\`${payload.projectKey}\`]`,
        ) as ServiceDeskResponse[],
      );
      if (oneServiceDesk) {
        return oneServiceDesk;
      }
      console.error(
        `Failed: No service desk found for Project Key "${payload.projectKey}"`,
      );
      return `Failed to find service desk for Project Key "${payload.projectKey}"\n`;
    }
    // TODO: check status codes and throw errors
    console.error(`Failed: Project Key "${payload.projectKey}"`);
    return `Failed for Project Key "${payload.projectKey}"\n`;
  } catch (error) {
    console.log(error);
    return `Failed for Project Key "${payload.projectKey}"\n`;
  }
}

export async function listQueriesForQueues(payload: ListQueriesPayload) {
  console.debug(`Request: Service Desk Id "${payload.serviceDeskId}"`);
  try {
    const response = await api
      .asUser()
      .requestJira(
        route`/rest/servicedeskapi/servicedesk/${payload.serviceDeskId}/queue`,
        {
          headers: {
            Accept: "application/json",
          },
        },
      );
    console.debug(`Response: ${response.status} ${response.statusText}`);
    // console.debug(JSON.stringify(await response.json()));
    if (response.ok) {
      console.debug(`Success: Service Desk Id "${payload.serviceDeskId}"`);
      const responseJson = (await response.json()) as ServiceDeskResultPage;
      if (responseJson.start + responseJson.limit < responseJson.size) {
        // TODO: then iterate to get more pages
      }
      console.debug(
        `Queues: size=${responseJson.size}, isLastPage=${responseJson.isLastPage}`,
      );
      const listOfQueries = jmespath.search(
        responseJson,
        `values[*].jql`,
      ) as string[];
      return listOfQueries;
    }
    // TODO: check status codes and throw errors
    console.error(`Failed: Service Desk Id "${payload.serviceDeskId}"`);
    return `Failed for Service Desk Id "${payload.serviceDeskId}"\n`;
  } catch (error) {
    console.log(error);
    return `Failed for Service Desk Id "${payload.serviceDeskId}"\n`;
  }
}

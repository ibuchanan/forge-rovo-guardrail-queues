import type { FetchServiceDeskPayload } from "./actionpayload";
import {
  fetchServiceDesk,
  listQueriesForQueues,
  type ServiceDeskResponse,
} from "./jira/servicedesk/servicedesk";

interface RequestFormatServiceDeskAndQueueQueries {
  serviceDesk: ServiceDeskResponse;
  queries: string[];
}

export async function fetchServiceDeskWithQueues(
  payload: FetchServiceDeskPayload,
): Promise<string> {
  console.debug(`context: ${JSON.stringify(payload.context)}`);
  const serviceDesk = await fetchServiceDesk(payload);
  console.debug(`fetchServiceDesk: ${JSON.stringify(serviceDesk)}`);
  if (typeof serviceDesk === "string") {
    return serviceDesk;
  }
  const queries = await listQueriesForQueues({
    serviceDeskId: serviceDesk.id,
    context: payload.context,
  });
  console.debug(`listQueriesForQueues: ${JSON.stringify(queries)}`);
  if (typeof queries === "string") {
    return queries;
  }
  const dataToFormat = {
    serviceDesk: serviceDesk,
    queries: queries,
  } as RequestFormatServiceDeskAndQueueQueries;
  const content = formatServiceDeskAndQueueQueries(dataToFormat);
  return content;
}

function formatServiceDeskAndQueueQueries(
  payload: RequestFormatServiceDeskAndQueueQueries,
): string {
  let doc = `# Service Desk: ${payload.serviceDesk.projectName}\n`;
  doc += JSON.stringify(payload.queries);
  console.debug(`doc: ${doc}`);
  return doc;
}

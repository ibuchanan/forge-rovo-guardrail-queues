/*
https://developer.atlassian.com/cloud/jira/service-desk/rest/intro/#pagination

{
    "start" : 0,
    "limit" : 10,
    "size" : 7,
    "isLastPage" : true,
    "_links": {
        "self": "https://api.atlassian.com/ex/jira/abc-123/rest/servicedeskapi/servicedesk",
        "base": "https://example.atlassian.net",
        "context": ""
    },
    "values": [
        { result 0 },
        { result 1 },
        { result 2 },
        { result 3 },
        { result 4 },
        { result 5 },
        { result 6 }
    ]
}
*/

export interface PagedResponse {
  start: number;
  limit: number;
  size: number;
  isLastPage?: boolean;
}

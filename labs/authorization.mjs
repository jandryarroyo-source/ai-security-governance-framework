// Synthetic LAB SEC 01 fixture: deny by default. No network or credentials.
export function authorize(request) {
  if (!request || typeof request !== 'object' || Array.isArray(request)) return false;
  return request.active === true && request.action === 'READ' &&
    request.project === 'PRJ-A' && request.resource === 'DOC-01';
}

export default function joinClassNames(...candidateClassNames) {
  return candidateClassNames.filter(Boolean).join(' ');
}

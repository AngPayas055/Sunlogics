import ts from 'typescript-eslint'
export default [...ts.configs.recommended,{ignores:['.next/**','next-env.d.ts','*.cjs']}]

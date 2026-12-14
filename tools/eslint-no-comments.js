const DIRECTIVE =
  /^\s*(eslint-|@ts-expect-error\b|@vitest-environment\b|\/ <reference\b)/;

const noComments = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Disallow comments. Names, types and tests carry intent; ADRs carry the why.",
    },
    messages: {
      comment:
        "Comments are not allowed. Encode it in a name, a type or a test, or record the why in docs/adr/.",
    },
    schema: [],
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (comment.type === "Shebang" || DIRECTIVE.test(comment.value)) {
            continue;
          }
          context.report({ loc: comment.loc, messageId: "comment" });
        }
      },
    };
  },
};

export default {
  meta: { name: "local" },
  rules: { "no-comments": noComments },
};

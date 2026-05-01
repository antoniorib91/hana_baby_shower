class ErrorValidation extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ErrorValidation";
  }
}

const isValidSlug = (params: { slug?: string }): boolean => {
  const { slug } = params;

  const trimmedSlug = slug?.trim();
  return !!trimmedSlug && trimmedSlug.length > 0;
};

const validateSlug = (slug: string | undefined): void => {
  if (!isValidSlug({ slug })) {
    throw new ErrorValidation("Invalid Id");
  }
};

export { ErrorValidation, isValidSlug, validateSlug };

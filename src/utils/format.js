const customFormat = {};

/**
 *
 * @param {*} options
 * @param {*} dictCode
 * @returns {Object}
 */
customFormat.formatDicObj = (options, dictCode) => {
  const { dictDataCode, dictDataName } = options.find(
    v => v.dictDataCode === dictCode
  );

  return {
    code: dictDataCode,
    info: dictDataName
  };
};

export default customFormat;

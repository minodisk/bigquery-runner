import type { TableReference } from "shared";
import { getTableName } from "shared";
import type { ConfigManager } from "./configManager";
import type { Logger } from "./logger";
import type { RunnerManager } from "./runner";

export type Previewer = ReturnType<typeof createPreviewer>;

export const createPreviewer = ({
  logger,
  configManager,
  runnerManager,
}: {
  logger: Logger;
  configManager: ConfigManager;
  runnerManager: RunnerManager;
}) => {
  return {
    async preview(tableReference: TableReference) {
      const {
        previewer: { rowsPerPage },
      } = configManager.get();

      logger.log("previewing table:", getTableName(tableReference));

      const runnerResult = await runnerManager.previewTable({
        title: tableReference.tableId,
        tableReference,
        maxResults: rowsPerPage || 100,
      });
      if (!runnerResult.success) {
        logger.error(runnerResult);
        return;
      }
      const runner = runnerResult.value;

      await runner.run();
    },

    dispose() {
      // do nothing
    },
  };
};

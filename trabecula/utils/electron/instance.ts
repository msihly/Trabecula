import fs from "fs";
import path from "path";
import {
  checkFileExists,
  getInstanceId,
  hasInstance,
  INSTANCE_BUILD_FILE,
  InstanceMap,
  readInstanceBuild,
  readInstances,
} from "trabecula/utils/server";

const INSTANCE_ARG = "--instance=";

export const getInstanceAppId = (appName: string, folder: string) =>
  `${appName}.${getInstanceId(folder)}`;

export const resolveInstance = ({
  appDir,
  isPackaged,
}: {
  appDir: string;
  isPackaged: boolean;
}) => {
  const arg = process.argv
    .find((value) => value.startsWith(INSTANCE_ARG))
    ?.slice(INSTANCE_ARG.length);

  try {
    let folder: string;
    let instances: InstanceMap;
    let name: string;

    if (isPackaged) {
      const build = readInstanceBuild(appDir);
      if (!build)
        throw new Error(`${appDir} has no ${INSTANCE_BUILD_FILE} naming the instance it runs as.`);

      folder = build.folder ? path.resolve(appDir, build.folder) : appDir;
      instances = build.instances;
      name = build.name;
    } else {
      const definitions = readInstances(appDir);

      if (arg === undefined) throw new Error("Name the instance to run, as --instance=<name>.");
      else if (!hasInstance(definitions.instances, arg))
        throw new Error(`"${arg}" isn't one of the instances in ${appDir}'s instances.json.`);

      folder = definitions.instances[arg];
      instances = definitions.instances;
      name = arg;
    }

    const userDataPath = path.resolve(folder, "userData");

    fs.mkdirSync(userDataPath, { recursive: true });

    return { error: null as string, folder: path.resolve(folder), instances, name, userDataPath };
  } catch (error) {
    return {
      error: error.message as string,
      folder: null as string,
      instances: {} as InstanceMap,
      name: null as string,
      userDataPath: null as string,
    };
  }
};

export const listOtherInstanceConfigs = async (instances: InstanceMap, ownName: string) => {
  const configs: { configPath: string; name: string }[] = [];

  for (const [name, folder] of Object.entries(instances)) {
    const configPath = path.resolve(folder, "config.json");

    if (name !== ownName && (await checkFileExists(configPath))) configs.push({ configPath, name });
  }

  return configs;
};

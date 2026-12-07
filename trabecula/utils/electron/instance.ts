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

/** Names the instance a development run uses, as `--instance=<name>`. */
const INSTANCE_ARG = "--instance=";

/** An instance's Windows app ID, from its folder, so its windows group on the taskbar apart from other instances'. */
export const getInstanceAppId = (appName: string, folder: string) =>
  `${appName}.${getInstanceId(folder)}`;

/**
 * The instance this launch runs as, with every instance's folder and its user data folder in the instance's folder:
 * - A build runs in its own folder as the instance in the instance file beside its executable.
 * - A development run runs as the instance `--instance=<name>` names in the repository's instances file.
 *
 * A launch that can't run, such as a build without an instance file or a development run without a name, comes back with why. The user data folder is created if it's missing, as Electron only takes one that exists.
 */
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

      folder = appDir;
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

/** Every other instance's config file that exists, in the order the instances are listed, with each instance's name. */
export const listOtherInstanceConfigs = async (instances: InstanceMap, ownName: string) => {
  const configs: { configPath: string; name: string }[] = [];

  for (const [name, folder] of Object.entries(instances)) {
    const configPath = path.resolve(folder, "config.json");

    if (name !== ownName && (await checkFileExists(configPath))) configs.push({ configPath, name });
  }

  return configs;
};

import fs from "fs";
import path from "path";
import {
  checkFileExists,
  getInstanceId,
  getInstancesExample,
  hasInstance,
  InstanceMap,
  INSTANCES_FILE,
  readInstanceBuild,
  readInstances,
} from "trabecula/utils/server";

/** Picks the instance a development run uses, as `--instance=<name>`, in place of the repository's dev instance. */
const INSTANCE_ARG = "--instance=";

/** An instance's Windows app ID, from its folder, so its windows group on the taskbar apart from other instances'. */
export const getInstanceAppId = (appName: string, folder: string) =>
  `${appName}.${getInstanceId(folder)}`;

/**
 * The instance this launch runs as, with every instance's folder and its user data folder:
 * - A build runs in its own folder as the instance in the instance file beside its executable.
 * - A development run runs as the one `--instance=<name>` names in the repository's instances file, or else its dev instance, with its user data in that instance's folder.
 * - A build without an instance file, such as a release, and a development run in a repository without an instances file, run standalone as their own instance in the app's folder, named after it, with the user data folder the app has always used beside its resources.
 *
 * A launch that can't run comes back with why, and a standalone run says so. The user data folder is created if it's missing, as Electron only takes one that exists.
 */
export const resolveInstance = ({
  appDir,
  folderPath,
  isPackaged,
}: {
  appDir: string;
  folderPath: string;
  isPackaged: boolean;
}) => {
  const arg = process.argv
    .find((value) => value.startsWith(INSTANCE_ARG))
    ?.slice(INSTANCE_ARG.length);
  const standaloneName = path.basename(appDir);

  let folder: string = null;
  let instances: InstanceMap = {};
  let isStandalone = false;
  let name: string = null;
  let userDataPath: string = null;

  try {
    if (isPackaged) {
      const build = readInstanceBuild(appDir);

      folder = appDir;
      isStandalone = !build;
      name = build?.name ?? standaloneName;
      instances = build?.instances ?? { [name]: appDir };
      userDataPath = path.resolve(build ? appDir : folderPath, "userData");
    } else if (!fs.existsSync(path.resolve(appDir, INSTANCES_FILE))) {
      if (arg !== undefined)
        throw new Error(
          `"${arg}" can't be run, as ${appDir} has no instances.json, which names each instance's folder, such as ${getInstancesExample(arg)}.`,
        );

      folder = appDir;
      isStandalone = true;
      name = standaloneName;
      instances = { [name]: appDir };
      userDataPath = path.resolve(folderPath, "userData");
    } else {
      const definitions = readInstances(appDir);

      name = arg ?? definitions.dev;
      if (!name)
        throw new Error(`Name the instance to run, or set "dev" in ${appDir}'s instances.json.`);
      else if (!hasInstance(definitions.instances, name))
        throw new Error(`"${name}" isn't one of the instances in ${appDir}'s instances.json.`);

      folder = definitions.instances[name];
      instances = definitions.instances;
      userDataPath = path.resolve(folder, "userData");
    }

    fs.mkdirSync(userDataPath, { recursive: true });

    return {
      error: null as string,
      folder: path.resolve(folder),
      instances,
      isStandalone,
      name,
      userDataPath,
    };
  } catch (error) {
    return {
      error: error.message as string,
      folder: null as string,
      instances,
      isStandalone: false,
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

export interface TrelloConfig {
  apiKey: string;
  token: string;
  defaultBoardId?: string;
  boardId?: string;
  workspaceId?: string;
  /** Optional list of workspace IDs to restrict access to. If set, only these workspaces can be accessed. */
  allowedWorkspaceIds?: string[];
}

export interface TrelloBoard {
  id: string;
  name: string;
  desc: string;
  closed: boolean;
  idOrganization: string;
  url: string;
  shortUrl: string;
}

export interface TrelloWorkspace {
  id: string;
  name: string;
  displayName: string;
  desc?: string;
  url: string;
  website?: string;
}

export interface TrelloCard {
  id: string;
  name: string;
  desc: string;
  due: string | null;
  idList: string;
  idLabels: string[];
  closed: boolean;
  url: string;
  dateLastActivity: string;
  idBoard?: string;
  /** Raw Power-Up records as Trello returns them; resolved into `powerUps` for listings. */
  pluginData?: TrelloPluginData[];
  /** Power-Up payloads keyed by plugin name, e.g. `{ "Story Points": { storyPoints: 5 } }`. */
  powerUps?: PowerUpValues;
}

/** A Power-Up record attached to a card (or board) by a plugin. */
export interface TrelloPluginData {
  id: string;
  idPlugin: string;
  /** 'card' for per-card data, 'board' for board-level plugin config. */
  scope?: string;
  idModel: string;
  /** JSON-encoded payload, e.g. '{"storyPoints":5}'. */
  value: string;
  access?: string;
  dateLastUpdated?: string;
}

/** Power-Up payloads keyed by plugin name (or idPlugin when the name is unknown). */
export type PowerUpValues = Record<string, unknown>;

/** A Power-Up enabled on a board. The plugins endpoint ignores `fields`, so this is a partial view. */
export interface TrelloBoardPlugin {
  id: string;
  name?: string;
}

export interface TrelloList {
  id: string;
  name: string;
  closed: boolean;
  idBoard: string;
  pos: number;
}

export interface TrelloAction {
  id: string;
  idMemberCreator: string;
  type: string;
  date: string;
  data: {
    text?: string;
    card?: {
      id: string;
      name: string;
    };
    list?: {
      id: string;
      name: string;
    };
    board: {
      id: string;
      name: string;
    };
  };
  memberCreator: {
    id: string;
    fullName: string;
    username: string;
  };
}

export interface TrelloLabel {
  id: string;
  name: string;
  color: string;
}

export interface TrelloMember {
  id: string;
  fullName: string;
  username: string;
  avatarUrl: string | null;
}

export interface TrelloAttachment {
  id: string;
  name: string;
  url: string;
  fileName: string | null;
  bytes: number | null;
  date: string;
  mimeType: string;
  previews: Array<{
    id: string;
    url: string;
    width: number;
    height: number;
  }>;
  isUpload: boolean;
}

export interface TrelloCheckItem {
  id: string;
  name: string;
  state: 'complete' | 'incomplete';
  pos: number;
  due?: string | null;
  dueReminder?: number | null;
  idMember?: string | null;
}

export interface TrelloCheckItemUpdate {
  name?: string;
  state?: 'complete' | 'incomplete';
  pos?: number | 'top' | 'bottom';
  due?: string | null;
  dueReminder?: number | null;
  idMember?: string | null;
}

export interface TrelloChecklist {
  id: string;
  name: string;
  idCard: string;
  pos: number;
  checkItems: TrelloCheckItem[];
}

export interface TrelloLabelDetails {
  id: string;
  idBoard: string;
  name: string;
  color: string;
}

export interface TrelloComment {
  id: string;
  date: string;
  data: {
    text: string;
    card?: {
      id: string;
      name: string;
    };
  };
  memberCreator: {
    id: string;
    fullName: string;
    username: string;
    avatarUrl?: string;
  };
}

export interface TrelloCustomFieldDefinition {
  id: string;
  idModel: string;
  modelType: string;
  fieldGroup: string;
  name: string;
  type: 'text' | 'number' | 'checkbox' | 'date' | 'list';
  pos: number;
  display: {
    cardFront: boolean;
  };
  options?: TrelloCustomFieldOption[];
}

export interface TrelloCustomFieldOption {
  id: string;
  idCustomField: string;
  value: { text: string };
  color: string;
  pos: number;
}

export interface TrelloCustomFieldItem {
  id: string;
  idCustomField: string;
  idModel: string;
  modelType: string;
  idValue?: string;
  value?: {
    text?: string;
    number?: string;
    checked?: string;
    date?: string;
  } | null;
}

export interface TrelloBadges {
  attachmentsByType?: {
    trello?: {
      board: number;
      card: number;
    };
  };
  location: boolean;
  votes: number;
  viewingMemberVoted: boolean;
  subscribed: boolean;
  fogbugz: string;
  checkItems: number;
  checkItemsChecked: number;
  checkItemsEarliestDue?: string | null;
  comments: number;
  attachments: number;
  description: boolean;
  due?: string | null;
  dueComplete: boolean;
  start?: string | null;
}

export interface TrelloCover {
  idAttachment?: string | null;
  color?: string | null;
  idUploadedBackground?: string | null;
  size: 'normal' | 'full';
  brightness: 'light' | 'dark';
  isTemplate: boolean;
}

export interface EnhancedTrelloCard {
  // Basic fields
  id: string;
  name: string;
  desc: string;
  descData?: {
    emoji?: Record<string, unknown>;
  };
  due: string | null;
  dueComplete: boolean;
  dueReminder: number | null;
  start: string | null;
  idList: string;
  idBoard: string;
  closed: boolean;
  url: string;
  shortUrl: string;
  dateLastActivity: string;
  pos: number;

  // Enhanced fields
  labels: TrelloLabelDetails[];
  idLabels: string[];
  attachments: TrelloAttachment[];
  checklists: TrelloChecklist[];
  members: TrelloMember[];
  idMembers: string[];
  comments: TrelloComment[];
  customFieldItems?: TrelloCustomFieldItem[];
  badges: TrelloBadges;
  cover: TrelloCover;

  // List and board info
  list?: {
    id: string;
    name: string;
  };
  board?: {
    id: string;
    name: string;
    url: string;
  };
}

export interface RateLimiter {
  canMakeRequest(): boolean;
  waitForAvailableToken(): Promise<void>;
}

// Enhanced checklist types for MCP tools
export interface CheckList {
  id: string;
  name: string;
  items: CheckListItem[];
  percentComplete: number;
}

export interface CheckListItem {
  id: string;
  text: string;
  complete: boolean;
  parentCheckListId: string;
}

/**
 * Result of a successful acceptance-criteria lookup: a checklist whose name matched
 * one of the recognized aliases was found. `items` may still be empty — that is a
 * real answer ("the checklist exists and is empty"), distinct from `found: false`.
 */
export interface AcceptanceCriteriaFound {
  found: true;
  /** All items of the matching checklist(s), in API order. */
  items: CheckListItem[];
  /** Rounded percentage of `items` that are complete; exactly 0 when `items` is empty. */
  percentComplete: number;
  /** The incomplete subset of `items`, source order preserved. */
  unmet: CheckListItem[];
  /** Checklist name exactly as written on the board (original casing). */
  matchedChecklistName: string;
}

/**
 * Result when no checklist in the searched scope matched a recognized
 * acceptance-criteria name. Explicit, never a bare empty list.
 */
export interface AcceptanceCriteriaNotFound {
  found: false;
  /** Human-readable explanation, naming the aliases that were tried. */
  reason: string;
  /** Names (original casing) of the checklists that do exist in the searched scope. */
  availableChecklists: string[];
}

export type AcceptanceCriteriaResult = AcceptanceCriteriaFound | AcceptanceCriteriaNotFound;
